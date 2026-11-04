import { Badge } from "@/components/zero/badge";
import { Button } from "@/components/zero/button";

export default function TypographyLabels() {
  return (
    <div className="grid w-full max-w-md gap-3">
      {/* what leans is the display face, heavy and italic */}
      <Badge>Rush</Badge>
      <p className="font-black font-zero text-zero-xl italic">
        Two crates for the canal gate
      </p>
      {/* what is read is the text face, upright */}
      <p className="font-medium font-zero-text text-zero-md text-zero-text-2">
        Pick up at Tower 9 and drop them before the night shift ends. The east
        district bridge is closed after 22:00.
      </p>
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Button variant="secondary" size="sm">
          Later
        </Button>
        <Button>Accept job</Button>
      </div>
    </div>
  );
}
