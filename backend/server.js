import express from "express";
import mysql from "mysql";
import cors from "cors";
import "dotenv/config";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const allowedOrigin = process.env.FRONTEND_URL;

app.use(
  cors(
    allowedOrigin
      ? { origin: allowedOrigin, credentials: true }
      : { origin: true }
  )
);
const db = mysql.createConnection({
  host: "ucka.veleri.hr",
  user: "lsutlic",
  password: "11",
  port: 3306,
  database: "lsutlic"
});

db.connect(err => {
  if (err) console.error(err);
});

app.post("/api/login", (req, res) => {
  const { korisnicko_ime, lozinka } = req.body;
  if (!korisnicko_ime || !lozinka) return res.status(400).json({ error: "Unesite korisničko ime i lozinku." });

  const query = "SELECT id, ime, prezime, email, korisnicko_ime, tip FROM korisnik WHERE korisnicko_ime = ? AND lozinka = ?";
  db.query(query, [korisnicko_ime, lozinka], (err, results) => {
    if (err) return res.status(500).json({ error: "Greška na serveru." });
    if (results.length === 0) return res.status(401).json({ error: "Neispravno korisničko ime ili lozinka." });
    res.json({ message: "Prijava uspješna!", user: results[0] });
  });
});

app.get("/api/virtualni-obilasci", (req, res) => {
  const query = "SELECT * FROM virtualni_obilasci ORDER BY id DESC";
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: "Greška pri dohvaćanju podataka" });
    res.json(results);
  });
});

app.get("/api/virtualni-obilasci-zadnja-tri", (req, res) => {
  const query = "SELECT * FROM virtualni_obilasci ORDER BY id DESC LIMIT 3";
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: "Greška pri dohvaćanju zadnja tri obilaska" });
    res.json(results);
  });
});

app.post("/api/unos_obilaska", (req, res) => {
  const { naziv, nekretnina, opis, slika } = req.body;
  if (!naziv || !nekretnina) return res.status(400).json({ error: "Naziv i Nekretnina su obavezni." });

  db.query("SELECT MAX(id) AS maxId FROM virtualni_obilasci", (err, rows) => {
    if (err) return res.status(500).json({ error: "Greška pri dohvaćanju najvećeg ID-a." });

    const nextId = (rows[0].maxId || 0) + 1;
    const query = "INSERT INTO virtualni_obilasci (id, naziv, nekretnina, opis, slika) VALUES (?, ?, ?, ?, ?)";
    db.query(query, [nextId, naziv, nekretnina, opis || null, slika || null], err2 => {
      if (err2) return res.status(500).json({ error: "Greška pri dodavanju obilaska." });
      res.json({ id: nextId, naziv, nekretnina, opis: opis || null, slika: slika || null });
    });
  });
});

app.post("/api/kupi-obilazak", (req, res) => {
  const { korisnik_id, obilazak_id } = req.body;
  if (!korisnik_id || !obilazak_id) return res.status(400).json({ error: "Nedostaju podaci." });

  const cijenaObilaska = 50;

  db.beginTransaction(err => {
    if (err) return res.status(500).json({ error: "Greška pri transakciji." });

    db.query("SELECT MAX(id) AS maxId FROM racun", (err1, rows1) => {
      if (err1) return db.rollback(() => res.status(500).json({ error: "Greška pri dohvaćanju najvećeg ID-a računa." }));

      const nextRacunId = (rows1[0].maxId || 0) + 1;
      db.query("INSERT INTO racun (id, id_kupac, ukupna_cijena) VALUES (?, ?, ?)", [nextRacunId, korisnik_id, cijenaObilaska], err2 => {
        if (err2) return db.rollback(() => res.status(500).json({ error: "Greška pri stvaranju računa." }));

        db.query("SELECT MAX(id) AS maxId FROM obilazak_racuna", (err3, rows2) => {
          if (err3) return db.rollback(() => res.status(500).json({ error: "Greška pri dohvaćanju najvećeg ID-a stavke računa." }));

          const nextObilazakRacunId = (rows2[0].maxId || 0) + 1;
          db.query("INSERT INTO obilazak_racuna (id, id_racun, id_obilazak) VALUES (?, ?, ?)", [nextObilazakRacunId, nextRacunId, obilazak_id], err4 => {
            if (err4) return db.rollback(() => res.status(500).json({ error: "Greška pri dodavanju obilaska u račun." }));

            db.commit(err5 => {
              if (err5) return db.rollback(() => res.status(500).json({ error: "Greška pri potvrdi transakcije." }));
              res.json({ success: true, message: "Kupili ste virtualni obilazak!", racunId: nextRacunId, obilazak_id });
            });
          });
        });
      });
    });
  });
});

app.get("/api/prodani-obilasci", (req, res) => {
  const query = `
    SELECT 
      vo.id AS id_obilaska,
      vo.naziv AS naziv_obilaska,
      COUNT(orac.id) AS broj_kupnji,
      COUNT(orac.id) * 50 AS ukupna_zarada
    FROM virtualni_obilasci vo
    JOIN obilazak_racuna orac ON vo.id = orac.id_obilazak
    JOIN racun r ON r.id = orac.id_racun
    GROUP BY vo.id, vo.naziv
    ORDER BY broj_kupnji DESC
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: "Greška pri dohvaćanju prodanih obilazaka." });
    res.json(results);
  });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Server running on port ${port}`);
});