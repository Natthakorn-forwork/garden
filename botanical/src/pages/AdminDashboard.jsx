import { useEffect, useState } from "react";
import { supabase } from "../api/supabase";

const ADMIN_PASSCODE = "a";

export default function AdminDashboard() {
  const [plants, setPlants] = useState([]);

  const [customId, setCustomId] = useState("");
  const [commonName, setCommonName] = useState("");
  const [scientificName, setScientificName] = useState("");
  const [family, setFamily] = useState("");
  const [category, setCategory] = useState("");
  const [characteristics, setCharacteristics] = useState("");
  const [location, setLocation] = useState("");

  const [file, setFile] = useState(null);
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  useEffect(() => {
    loadPlants();
  }, []);

  async function loadPlants() {
    const { data, error } = await supabase
      .from("plants")
      .select("*")
      .order("created_at", { ascending: false });

    console.log("LOAD:", data, error);
    setPlants(data || []);
  }

  async function uploadImage(file) {
    if (!file) return null;

    const filename = `${Date.now()}-${file.name}`;
    console.log("UPLOAD FILE:", filename);

    const { error } = await supabase.storage
      .from("plants")
      .upload(filename, file, { upsert: false });

    if (error) {
      console.error("UPLOAD ERROR:", error);
      setError("อัปโหลดรูปไม่สำเร็จ");
      return null;
    }

    return filename;
  }

  async function addPlant() {
    setError("");
    setInfo("");

    if (passcode !== ADMIN_PASSCODE) {
      setError("รหัสลับไม่ถูกต้อง");
      return;
    }

    let imagePath = null;
    if (file) {
      imagePath = await uploadImage(file);
      if (!imagePath) return;
    }

    // ⭐ payload ที่ปลอดภัย
    const payload = {
  custom_id: customId.trim() !== "" ? customId.trim() : null,
  common_name: commonName,
  scientific_name: scientificName,
  family,
  category,
  characteristics,
  location,
  image_path: imagePath,
};

console.log("INSERT PAYLOAD:", payload);

const { error } = await supabase.from("plants").insert(payload);

if (error) {
  console.error("INSERT ERROR:", error);
  setError(error.message);
  return;
}


    // reset
    setCustomId("");
    setCommonName("");
    setScientificName("");
    setFamily("");
    setCategory("");
    setCharacteristics("");
    setLocation("");
    setFile(null);
    setPasscode("");
    setInfo("เพิ่มข้อมูลเรียบร้อย");

    loadPlants();
  }

  function getImageUrl(path) {
    if (!path) return null;
    return supabase.storage
      .from("plants")
      .getPublicUrl(path).data.publicUrl;
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">
        ระบบจัดการข้อมูลพรรณไม้ (Admin)
      </h1>

      <div className="bg-white p-6 border shadow mb-8 grid grid-cols-2 gap-3">
        <input
          placeholder="ID (เว้นว่างให้ระบบสร้าง)"
          value={customId}
          onChange={(e) => setCustomId(e.target.value)}
          className="border p-2 col-span-2"
        />
        <input
          placeholder="ชื่อสามัญ"
          value={commonName}
          onChange={(e) => setCommonName(e.target.value)}
          className="border p-2"
        />
        <input
          placeholder="ชื่อวิทยาศาสตร์"
          value={scientificName}
          onChange={(e) => setScientificName(e.target.value)}
          className="border p-2"
        />
        <input
          placeholder="วงศ์"
          value={family}
          onChange={(e) => setFamily(e.target.value)}
          className="border p-2"
        />
        <input
          placeholder="ประเภท"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2"
        />
        <input
          placeholder="ลักษณะเด่น"
          value={characteristics}
          onChange={(e) => setCharacteristics(e.target.value)}
          className="border p-2 col-span-2"
        />
        <input
          placeholder="แหล่งที่พบ"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="border p-2 col-span-2"
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0] || null)}
          className="border p-2 col-span-2"
        />
        <input
          type="password"
          placeholder="รหัสลับผู้ดูแล"
          value={passcode}
          onChange={(e) => setPasscode(e.target.value)}
          className="border p-2 col-span-2"
        />
        {error && <p className="text-red-600 col-span-2">{error}</p>}
        {info && <p className="text-green-700 col-span-2">{info}</p>}
        <button
          onClick={addPlant}
          className="bg-green-700 text-white px-6 py-2 rounded col-span-2"
        >
          Add
        </button>
      </div>

      <div className="bg-white border shadow">
        <table className="w-full">
          <thead className="bg-green-200">
            <tr>
              <th className="border p-2">ชื่อ</th>
              <th className="border p-2">รูป</th>
            </tr>
          </thead>
          <tbody>
            {plants.map((p) => {
              const imageUrl = getImageUrl(p.image_path);
              return (
                <tr key={p.id}>
                  <td className="border p-2">{p.common_name}</td>
                  <td className="border p-2">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        className="w-24 h-24 object-cover"
                        onError={(e) =>
                          (e.currentTarget.style.display = "none")
                        }
                      />
                    ) : (
                      "—"
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
