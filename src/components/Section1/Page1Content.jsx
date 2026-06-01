import LeftContent from "./LeftContent"
import RightContent from "./RightContent"


const Page1Content = (props) => {
  return (
    <div className="pb-10 pt-6 px-18 py-10 flex items-center gap-10  h-[90vh]">
        <LeftContent />
        <RightContent user={props.user}/>
    </div>
  )
}

export default Page1Content