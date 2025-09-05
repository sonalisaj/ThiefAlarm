import ObjectDetection from "@/components/object-detection";

export default function Home() {
  return (
    <main className="flex flex-col items-center min-h-screen p-8">
      <h1 className="gradient-title font-extrabold text-3xl md:text-6xl tracking-tighter md:px-6 text-center">Thief Detection Alarm</h1>
     
     <ObjectDetection />
     </main>
  );
}
