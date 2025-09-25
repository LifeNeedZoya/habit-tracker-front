import { Button } from "@/components/ui/button";
import {
  CircleCheckBigIcon,
  CirclePauseIcon,
  FlameIcon,
  NotepadText,
  Settings2Icon,
  SquarePen,
  TimerIcon,
  Volume2Icon,
} from "lucide-react";

const Page = () => {
  return (
    <div>
      <div className="flex justify-end text-sm">
        <div className="flex gap-4  mr-4 ">
          <span className="flex text-orange-500 gap-2">
            <FlameIcon size={18} />
            {2}
          </span>
          <span className="flex gap-2 text-blue-500">
            <TimerIcon size={18} />
            {3}
          </span>
          <span className="flex gap-2 text-green-400 ">
            <CircleCheckBigIcon size={15} className="mt-[3px]" />
            {4}
          </span>
        </div>
      </div>
      <div className="flex mt-[10%] justify-center ">
        <div className="bg-black size-80 md:size-96 rounded-full block text-white text-center align-middle space-y-3">
          {" "}
          <p className="block mt-28 text-lg">Focus session</p>
          <p className="text-7xl font-bold">{`1:00:00`}</p>
        </div>
      </div>
      <div className="flex justify-center gap-4 mt-8 scale-110">
        <Button size={"lg"} className="rounded-2xl">
          Pause
        </Button>
        <Button
          size={"icon"}
          variant={"outline"}
          className="rounded-2xl text-2xl"
        >
          <Volume2Icon />
        </Button>
        <Button size={"icon"} variant={"outline"} className="rounded-2xl">
          <CirclePauseIcon />
        </Button>
      </div>
      <div className="flex justify-center gap-4 mt-8 scale-110">
        <Button
          size={"lg"}
          className="rounded-2xl shadow-lg"
          variant={"outline"}
        >
          <Settings2Icon />
          Configure
        </Button>
        <Button variant={"outline"} className="rounded-2xl shadow-lg">
          <SquarePen />
          Log
        </Button>
        <Button variant={"outline"} className="rounded-2xl shadow-lg">
          <NotepadText />
          Todo
        </Button>
      </div>
    </div>
  );
};

export default Page;
