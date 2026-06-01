

const RightCardContent = (props) => {
  return (
        <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
            <h2 className=" bg-white text-xl  rounded-full h-12 w-12 flex justify-center items-center font-semibold">{props.id+1}</h2>
            <div>
                <p className="text-shadow-2xs textext=xl text-white mb-14 leading-relaxed">Lorem ipsum dolor sit amet.Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, odio?</p>
                <div className="flex justify-between">
                    <button style={{backgroundColor:props.color}} className=" text-white px-8 py-2 rounded-full font-medium ">{props.tag}</button>
                    <button className=" text-white px-3 py-2 rounded-full font-medium "><i className="ri-arrow-right-line"></i></button>
                </div>
            </div>
        </div>
  )
}

export default RightCardContent