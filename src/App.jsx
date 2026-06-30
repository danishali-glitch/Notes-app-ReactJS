import { useState } from "react";
import { X } from "lucide-react";
const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const formhandler = (e) => {
    e.preventDefault();
    const copy = [...task];
    copy.push({
      title,
      details,
    });
    setTask(copy);
    setDetails("");
    setTitle("");
  };

  const deleteNotes = (e) => {
    const copyTask = [...task];
    copyTask.splice(e, 1);
    setTask(copyTask);
  };

  return (
    <div className="bg-black lg:flex h-screen text-white">
      <form
        className="flex lg:w-1/2 p-10 flex-col  gap-10 "
        onSubmit={(e) => {
          formhandler(e);
        }}
      >
        <h1 className="font-bold  text-3xl text-white">Your Notes</h1>
        <input
          type="text"
          placeholder="Enter Notes Title..."
          className="px-5 font-medium w-full py-2 outline-none border-2 rounded"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <textarea
          type="text"
          placeholder="Enter Details"
          className="px-5 font-medium h-45 py-3 border-2 outline-none rounded"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />
        <button className="px-3 active:scale-105 font-medium py-2 bg-blue-400 rounded hover:cursor-pointer">
          Add Notes
        </button>
      </form>
      <div className="p-10 lg:w-1/2 lg:border-l-2 ">
        <h1 className="font-bold  text-3xl text-white">Your Notes</h1>
        <div className="container flex flex-wrap gap-5 h-[90] overflow-auto mt-5 scrollbar-none">
          {task.map((m, idx) => {
            return (
              <div
                key={idx}
                className="  w-40 h-50 flex bg-center justify-between items-start relative flex-col bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')] rounded-2xl"
              >
                <div className="overflow-auto scrollbar-none  px-2 pt-6 pb-10">
                  <h1 className="leading-tight  font-bold text-black">
                    {m.title}
                  </h1>
                  <p className=" text-gray-700 text-wrap">{m.details}</p>
                </div>
                <button
                  onClick={() => {
                    deleteNotes(idx);
                  }}
                  className="absolute active:scale-95 bottom-2 left-2 text-white bg-red-700 w-[90%] mx-auto rounded hover:bg-red-900 hover:cursor-pointer"
                >Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
