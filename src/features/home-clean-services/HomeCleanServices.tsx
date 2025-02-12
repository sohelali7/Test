import { FloorCareService } from "./floor-care-service"
import { FloorStripping } from "./floor-stripping";

export function HomeCleanServices(){

  return (
      <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
        <div>
          <FloorCareService/>
          <div>
            <FloorStripping/>
          </div>
         
        </div>
      </div>
    );
}