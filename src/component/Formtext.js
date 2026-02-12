import React, { useState } from "react";
// import "../App.css";

export default function Formtext(props) {
  // const [text, setText] = useState('Input text here');
  const [text, setText] = useState("");
  // setText("Enter text here ");
  const toUppercase = () => {
    setText(text.toUpperCase());
    props.showalert("converted to uppercase", "success")
  };
  const tolowercase = () => {
    setText(text.toLowerCase());
    props.showalert("converted to lowercase", "success")
    
  };
  const handleSentenceCase = () =>{
    let newText= text.split(" ").map((element)=>{
      return(
        element.charAt(0).toUpperCase() + element.slice(1)
        )
      });
      newText=newText.join(" ");
      setText(newText);
      props.showalert("Converted to Sentencecase", "success")
    //  let newtext = text.toLowerCase().replace(/\b\w/g, s => s.toUpperCase());
    //  setText(newtext);
    // let newText = text.charAt(0).toUpperCase() + text.slice(1);
    // setText(newText);
}

const speak = () => {
  let msg = new SpeechSynthesisUtterance();
  msg.text = text;
  window.speechSynthesis.speak(msg);
}

  const handleOnchange = (event) => {
    setText(event.target.value);
  };
  const cleartext = () => {
    let newtext = "";
    setText(newtext);
    props.showalert("Text cleared", "success")
    // setInterval(() => {
    //   document.title = "text cleared"
    // }, 2000);
  };

  // const toBold = () => {
  //   // let boldtext = text.style.font;
  //   // // newtext = {text};
  //   setText(text.bold());
  //   // document.getElementById("exampleFormControlTextarea1").addClasslist("bold");
  // };
  
  const copytext = () => {
    var content = document.getElementById("exampleFormControlTextarea1");
    content.select();
    navigator.clipboard.writeText(content.value);
    props.showalert("Text copied", "success")

  }
const removeSpaces = () => {
  let newtext = text.split(/[ ]+/)
  setText(newtext.join(" "))
  props.showalert("Extra spaces removed", "success")
  // props.showalert("Extra spaces removed", "success")

}
  return (
    <>
      <div className="container">
        <div className="mb-3"></div>
        <div className="mb-3" style={{
          color:props.mode==="light"? "black":"white"}}>
          <h2>{props.heading}</h2>

          <textarea
            className="form-control bold"
            placeholder="Input your text"
            value={text}
            style={{backgroundColor: props.mode==='light'?'#dad7d7':'#657ae6', color: props.mode==='light'?'black':'white'}}
            onChange={handleOnchange}
            id="exampleFormControlTextarea1"
            rows={5}
            defaultValue={""}
          />
        </div>

        <button
        disabled= {text.length===0}
          type="button"
          class="btn btn-primary mx-1 "
          onClick={toUppercase}
        >
          To Uppercase
        </button>
        <button
        disabled= {text.length===0}
          type="button"
          class="btn btn-primary mx-1 "
          onClick={tolowercase}
        >
          To Lowercase
        </button>
        <button
        disabled= {text.length===0}
          type="button"
          class="btn btn-primary mx-1 "
          onClick={handleSentenceCase}
        >
          To SentenceCase
        </button>
        <button disabled= {text.length===0} type="button" class="btn btn-primary mx-1 " onClick={cleartext}>
          Clear
        </button>
        <button disabled= {text.length===0} type="button" class="btn btn-primary mx-1 " onClick={speak}>
          Speak
        </button>
        {/* <button type="button" class="btn btn-primary mx-1 " onClick={toBold}>
          Bold
        </button> */}
        <button disabled= {text.length===0} type="button" class="btn btn-primary mx-1 " onClick={copytext}>
          Copy
        </button>
        <button disabled= {text.length===0} type="button" class="btn btn-primary mx-1 " onClick={removeSpaces}>
          Remove extra spaces
        </button>
        
      </div>

      <div className="container my-3" style={{color: props.mode==="light"? "black":"white"}}>
        <h2>Your text summary</h2>
        <p>
          {text.split(/\s+/).filter((Element) => {return Element.length!==0}).length} words and {text.length} characters ={text.length}
        </p>
        <p>{0.008 * text.split(" ").filter((Element) => {return Element.length!==0}).length} Minutes read </p>
        <h3>Preview</h3>
        <p>{text.length>0 ? text: "Nothing to preview."}</p>
      </div>
    </>
  );
}
