export default function TypographyTilt() {
  return (
    <div className="grid w-full max-w-md gap-6">
      {/* short display lettering whose length is known: tilted */}
      <p className="tilt font-black font-zero text-zero-2xl italic">
        Night shift
      </p>
      {/* a heading that carries content: level, black and italic */}
      <p className="font-black font-zero text-zero-xl italic">
        Deliver the sealed crate to the east district depot before the bridge
        closes
      </p>
    </div>
  );
}
