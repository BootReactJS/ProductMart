import { useRef } from "react";

export function UseRef(){
    var refHObject = useRef(null);

    function changeContent(){
       

        var pRef = refHObject.current;
        pRef.style.fontSize = "24px";
    }
    return (

        <div className="container">
            <p ref={refHObject}>Lorem ipsum dolor sit amet consectetur.</p>

            <button  id="buttonRef" onClick={changeContent}>useRef usage</button>
        </div>
    );
}
export default UseRef;