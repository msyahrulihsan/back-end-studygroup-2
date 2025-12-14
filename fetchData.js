// 3. Function Async
const getDataMahasiswa = async (id) => {
    // Try Catch
    try {
        console.log("Proses ambil data dari server");

        // Await-Fetch
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

        if (!response.ok) {
            throw new Error("Mahasiswa tidak ditemukan di dataabse kampus!");
        }

        const dataAPI = await response.json();
        // Destructuring

        const {name, email, phone } = dataAPI;
        console.log("Data berhasil didapatkan!");
        
        return{
            id: id,
            namaLengkap: name,
            email: email,
            kontak: phone,
        };

    } catch (error) {
        console.log("Terjadi Error"), error.message;
    } finally {
        console.log("Request Selesai");
    }
};

const main = async () => {
    const sukses = await getDataMahasiswa(8);
    console.log("Hasil Fetch Data Mahasiswa:", sukses);

    const gagal = await getDataMahasiswa(999);
    console.log("Error:", gagal);
} 

main();