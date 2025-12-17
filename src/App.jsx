import React from "react";
import { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);
  
  const submitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({title,details})
    setTask(copyTask)
    setDetails("");
    setTitle("");
  };

  const deleteNote = (idx) => {
    const copyTask = [...task]
    copyTask.splice(idx,1)
    setTask(copyTask)
  };

  return (
    <>
      <div className="bg-black h-screen text-white p-5 ">
        <div className="lg:h-full lg:flex lg:flex-row">
          <div className=" lg:w-1/2 lg:border-r">
            <h1 className="text-2xl text-center mt-7">Write Notes Here</h1>
            <form
              onSubmit={(e) => {
                submitHandler(e);
              }}
            >
              <div className="flex pb-5 flex-col items-center gap-5 mt-10 ">
                <input
                  type="text"
                  placeholder="Title"
                  className="border rounded-xl h-[5vh] w-[65vw] md:w-[30vw] lg:w-[25vw] p-2"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                  }}
                />
                <textarea
                  name=""
                  id=""
                  placeholder="describe here..."
                  className="border rounded-xl h-[25vh] w-[65vw] md:w-[30vw] p-3 lg:w-[25vw]"
                  value={details}
                  onChange={(e) => {
                    setDetails(e.target.value);
                  }}
                />
                <button
                  className="uppercase active:text-black active:bg-white active:scale-95 border p-2 rounded-xl"
                  oncl
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
          <div className="p-7 h-1/2 mt-10flex flex-col sm:items-center sm:justify-center">
            <h2 className="mb-5 md:text-center text-2xl text-center">NOTES</h2>
            <div className="flex gap-5 h-full w-full flex-wrap items-center overflow-auto justify-center overflow-auto">
              {task.map((elem, idx)=>{
                return (
                  <div key={idx} className="relative h-60 w-50 p-4 bg-white text-black rounded-2xl" >
                    <h3 onClick={(idx)=>{
                      deleteNote(idx)
                    }} className="absolute mt-2 mr-2 right-0 top-0 rounded-full bg-black h-6 w-7 text-center font-bold cursor-pointer text-white active:bg-red-600 " 
                    
                    >X</h3>
                    <h3 className="leading-tight text-xl font-bold">{elem.title}</h3>
                    <p className="mt-4 leading-tight ">{elem.details}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
// <div className="bg-black text-white flex md:flex flex-col">
//   <div className="h-screen w-1/2 border-r-2">
//     <form>
//       <div className="h-screen flex flex-col justify-center items-center">
//         <h1 className="text-4xl
//          mb-9">Write your Notes here.. </h1>
//         <input
//           type="text"
//           placeholder="Enter Note heading"
//           className="border-2 m-5 h-20 w-120 rounded-2xl p-5"
//         />
//         <textarea
//           type="text"
//           placeholder="Ennter Note here"
//           className="border-2 h-60 w-120 rounded-2xl p-5"
//         />
//       </div>
//     </form>
//   </div>

//   <div>
//     <h2>Recent Notes</h2>
//   </div>
// </div>
