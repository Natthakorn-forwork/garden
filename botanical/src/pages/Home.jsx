import { useEffect, useState } from "react";
import { supabase } from "../api/supabase";

export default function Home() {
  const [plants, setPlants] = useState([]);
  const [selected, setSelected] = useState(null); // สำหรับ modal

  useEffect(() => {
    loadPlants();
  }, []);

  async function loadPlants() {
    const { data, error } = await supabase
      .from("plants")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      return;
    }

    setPlants(data || []);
  }

  function getImageUrl(path) {
    if (!path) return null;
    return supabase.storage
      .from("plants")
      .getPublicUrl(path).data.publicUrl;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-green-800 text-white py-6 mb-8">
        <h1 className="text-center text-3xl font-bold">
          ฐานข้อมูลพรรณไม้สวนพฤกษศาสตร์
        </h1>
        <p className="text-center mt-2 text-green-100">
          Botanical Garden Plant Information System
        </p>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {plants.map((p) => {
            const imageUrl = getImageUrl(p.image_path);

            return (
              <div
                key={p.id}
                className="rounded-lg bg-white border shadow hover:shadow-lg transition cursor-pointer"
                onClick={() => setSelected(p)}
              >
                {/* Image */}
                <div className=" h-48 w-full overflow-hidden bg-gray-200">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={p.common_name}
                      className="w-full h-full object-cover"
                      onError={(e) =>
                        (e.currentTarget.style.display = "none")
                      }
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">
                      ไม่มีรูปภาพ
                    </div>
                  )}
                </div>

                {/* Text */}
                <div className="p-4">
                  <h2 className="font-bold text-[22px] mb-1 text-green-800">
                    {p.common_name}
                  </h2>
                  <p className="italic text-sm text-gray-500">
                    {p.scientific_name}
                  </p>
                  <p className="mt-2 text-sm">
                    <span className="font-semibold">ประเภท : </span>{" "}
                    {p.category || "-"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Modal */}
      {selected && (
        <PlantModal
          plant={selected}
          imageUrl={getImageUrl(selected.image_path)}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

/* ===========================
   Modal Component
=========================== */

function PlantModal({ plant, imageUrl, onClose }) {
  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-white max-w-3xl w-full mx-4 rounded-xl shadow-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center bg-green-800 text-white px-6 py-4">
          <h2 className="text-xl font-bold">
            รายละเอียดพรรณไม้
          </h2>
          <button
            onClick={onClose}
            className="text-white text-xl"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Image */}
          <div className="w-full h-64 bg-gray-200 overflow-hidden rounded-xl">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={plant.common_name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex  items-center  justify-center h-full text-gray-400">
                ไม่มีรูปภาพ
              </div>
            )}
          </div>

          {/* Details */}
          <div className="text-sm leading-6 text-[16px]  flex flex-col gap-1">
            <p>
              <strong >รหัสพืช:</strong>{" "}
              {plant.custom_id || "-"}
            </p>
            <p>
              <strong >ชื่อสามัญ:</strong>{" "}
              {plant.common_name}
            </p>
            <p>
              <strong > ชื่อวิทยาศาสตร์:</strong>{" "}
              <span className="italic ">
                {plant.scientific_name}
              </span>
            </p>
            <p>
              <strong>วงศ์:</strong>{" "}
              {plant.family || "-"}
            </p>
            <p>
              <strong>ประเภท:</strong>{" "}
              {plant.category || "-"}
            </p>
            <p>
              <strong>ลักษณะเด่น:</strong>{" "}
              {plant.characteristics || "-"}
            </p>
            <p>
              <strong>แหล่งที่พบ:</strong>{" "}
              {plant.location || "-"}
            </p>
            <p>
              <strong>วันที่บันทึก:</strong>{" "}
              {plant.record_date || "-"}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-100 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-green-700 text-white rounded"
          >
            ปิด
          </button>
        </div>
      </div>
    </div>
  );
}
