const express = require("express");
const router = express.Router();
const pool = require("../db/connection");

/*
GET → listar reservas
*/
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT *
      FROM bookings
      ORDER BY booking_date ASC, hour ASC
    `);

    res.json({
      ok: true,
      data: result.rows,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      ok: false,
      message: "Error obteniendo reservas",
    });
  }
});

router.put("/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatus = ["pending", "confirmed", "cancelled"];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        ok: false,
        message: "Estado inválido",
      });
    }

    const result = await pool.query(
      `
      UPDATE bookings
      SET status = $1
      WHERE id = $2
      RETURNING *
      `,
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        ok: false,
        message: "Reserva no encontrada",
      });
    }

    res.json({
      ok: true,
      message: "Estado actualizado correctamente",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Error actualizando reserva:", error);
    res.status(500).json({
      ok: false,
      message: "Error actualizando reserva",
    });
  }
});

/*
POST → crear nueva reserva
*/
router.post("/", async (req, res) => {
  try {
    const {
      client_name,
      phone,
      address,
      service,
      booking_date,
      shift,
      hour,
      attention_type,
      description,
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO bookings
      (
        client_name,
        phone,
        address,
        service,
        booking_date,
        shift,
        hour,
        attention_type,
        description
      )
      VALUES
      ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      RETURNING *
      `,
      [
        client_name,
        phone,
        address,
        service,
        booking_date,
        shift,
        hour,
        attention_type,
        description,
      ]
    );

    res.status(201).json({
      ok: true,
      message: "Reserva creada correctamente",
      data: result.rows[0],
    });
  } catch (error) {
    console.error(error);

    if (error.code === "23505") {
      return res.status(400).json({
        ok: false,
        message: "Ese horario ya está ocupado",
      });
    }

    res.status(500).json({
      ok: false,
      message: "Error creando reserva",
    });
  }
});

module.exports = router;