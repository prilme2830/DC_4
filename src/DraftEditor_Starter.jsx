import { useEffect, useRef, useState } from "react";

function DraftEditor_Starter() {
    
  const [text, setText] = useState("");
  const inputRef = useRef(0);
  const renderCount = useRef(0);


  // TODO 1
  useEffect(() => {
    inputRef.current.focus();
    }, []);
 
  // TODO 2
  useEffect(() => {
    console.log('Draft saved: ' , text);
    return () => {
      console.log("I am cleaning up");
    }
  }, [text]);

  //TODO3
  renderCount.current += 1;

    console.log('Render count: ' , renderCount.current);//temporary to check render count

  return (
    <>
      <input ref={inputRef} value={text} onChange={(e) => setText(e.target.value)}/>
      <p>Character count: {text.length}</p>

      <p>Render count: {renderCount.current}</p>
    </>
  );
}
export default DraftEditor_Starter