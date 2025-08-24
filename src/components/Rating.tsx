
import type { Interaction } from "../App"
interface RatingProps {
    value: number,
    setInteraction: React.Dispatch<React.SetStateAction<Interaction>>
}

function Rating({ value, setInteraction }: RatingProps) {
    return <button className="text-grey-500 w-12 bg-grey-900 brightness-125 rounded-full p-3 hover:bg-white hover:text-grey-950 hover:cursor-pointer focus:bg-white focus:text-grey-950 " onClick={() => setInteraction({ value: value, thanks: false })}>{value}</button>
}

export default Rating