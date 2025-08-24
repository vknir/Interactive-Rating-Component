import { useState } from "react";
import star from './assets/images/icon-star.svg'
import thankYou from './assets/images/illustration-thank-you.svg'
import Rating from './components/Rating.tsx'

export interface Interaction {
  thanks: boolean,
  value: number
}

function App() {

  const [interaction, setInteraction] = useState<Interaction>({ thanks: false, value: 0 })

  return <div className={`h-[450px] max-w-[400px] w-9/10 bg-grey-900 rounded-3xl flex flex-col ${interaction.thanks ? 'justify-around items-center' : 'justify-between items-start'} p-7`}>
    {interaction.thanks ?
      <>
        <img src={thankYou} alt="image of thank you" />
        <h1 className="bg-grey-900 brightness-115 rounded-full p-3 text-orange-500">You have selected {interaction.value} out of 5</h1>
        <p className="text-grey-500 text-center">We appreciate you taking time to give a rating. If you ever need more support, don't hesitate to get in touch!</p>
      </>
      :
      <>
        <img src={star} alt="star image" className=" rounded-full bg-grey-900 brightness-125 p-3 " />
        <h1 className="text-white font-bold text-3xl">How did we do?</h1>
        <p className="text-[15px] text-grey-500">Please let us know how we did with your support request. All feedback is appreciated to help us improve our offering!</p>
        <div className="flex justify-between w-full">
          <Rating value={1} setInteraction={setInteraction} />
          <Rating value={2} setInteraction={setInteraction} />
          <Rating value={3} setInteraction={setInteraction} />
          <Rating value={4} setInteraction={setInteraction} />
          <Rating value={5} setInteraction={setInteraction} />
        </div>
        <button onClick={() => { setInteraction({ thanks: true, value: interaction.value }) }} className="bg-orange-500 w-full p-2 rounded-full hover:cursor-pointer hover:bg-white hover:text-grey-950">SUBMIT</button>
      </>
    }
  </div>
}

export default App;