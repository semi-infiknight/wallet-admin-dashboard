import chains from "../constants/chains";
import { Card } from "./Card";

const AllChains = () => {

  return (
    <div className="w-full p-4">
      <div className="flex flex-wrap ">
        {chains.map((chain: any, index: number) => (
            <Card key={index} index={index} chain={chain} />
        ))}
      </div>
    </div>
  );
};

export default AllChains;
