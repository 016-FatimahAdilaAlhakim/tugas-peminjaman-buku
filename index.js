import express from "express";

const app = express();
app.use(express.json());

const dataDummy = [
    {id: 1, nama: "fatimah", buku: "sejarah", status: "dipinjam", tanggal_pinjam: "19-11-2025", tanggal_kembali: ""},
    {id: 2, nama: "nadila", buku: "pkn", status: "dikembalikan", tanggal_pinjam: "10-11-2025", tanggal_kembali: "19-11-2025"}
]

app.get("/users", (req, res) => {
    res.json(dataDummy);
});

app.get("/users/:id", (req, res) => {
    const { id } = req.params;
    const userID = dataDummy.find(item => item.id == id);
    
    if (!userID) {
        return res.json({ message: "Data tidak ditemukan" });
    }
    
    res.json(userID);
});

app.get("/", (req, res) => {
    res.json({msg: "Peminjaman Buku berjalan", code: 200});
});

app.post("/users", (req, res) => {
    const { nama, buku, status, tanggal_pinjam, tanggal_kembali } = req.body;
    const newData = {
        id: dataDummy.length + 1,
        nama: nama,
        buku: buku,
        status: status,
        tanggal_pinjam: tanggal_pinjam,
        tanggal_kembali: tanggal_kembali
    };

    dataDummy.push(newData);
    res.status(201).json(newData);
});

app.put("/users/:id", (req, res) => {
    const { id } = req.params;
    const { nama, buku, status, tanggal_pinjam, tanggal_kembali } = req.body;

    const user = dataDummy.find(item => item.id == id);

    if (!user) {
        return res.json({ message: "Data tidak ditemukan" });
    }

    user.nama = nama;
    user.buku = buku;
    user.status = status;
    user.tanggal_pinjam = tanggal_pinjam
    user.tanggal_kembali = tanggal_kembali

    res.json({ 
        message: "Berhasil diupdate", 
        data: user });
});

app.delete("/users/:id", (req, res) => {
    const { id } = req.params;

    const index = dataDummy.findIndex(item => item.id == id);

    if (index === -1) {
        return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    const deletedUser = dataDummy.splice(index, 1);

    res.json({
        message: "Data berhasil dihapus",
        data: deletedUser[0]
    });
});


app.listen(3000, () => {
    console.log("SERVER RUNNING ON http://localhost:3000")
});

