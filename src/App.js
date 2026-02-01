import React, { useState } from "react";
import Axios from "axios";
import "./App.css";
import { FaSearch } from "react-icons/fa";
import { FcSpeaker } from "react-icons/fc";

function App() {
  const [data, setData] = useState("");
  const [searchWord, setSearchWord] = useState("");

  const getMeaning = () => {
    Axios.get(
      `https://api.dictionaryapi.dev/api/v2/entries/en_US/${searchWord}`
    ).then((res) => setData(res.data[0]));
  };

  const playAudio = () => new Audio(data.phonetics[0]?.audio).play();

  return (
    <div className="App">
      <h1>Free Dictionary</h1>
      <div className="searchBox">
        <input
          type="text"
          placeholder="Search..."
          onChange={(e) => setSearchWord(e.target.value)}
        />
        <button onClick={getMeaning}>
          <FaSearch size="20px" />
        </button>
      </div>
      {data && (
        <div className="showResults">
          <h2>
            {data.word}{" "}
            {data.phonetics[0]?.audio && (
              <button onClick={playAudio}>
                <FcSpeaker size="26px" />
              </button>
            )}
          </h2>
          <p>
            <strong>Parts of speech:</strong> {data.meanings[0]?.partOfSpeech}
          </p>
          <p>
            <strong>Definition:</strong>{" "}
            {data.meanings[0]?.definitions[0]?.definition}
          </p>
          {data.meanings[0]?.definitions[0]?.example && (
            <p>
              <strong>Example:</strong>{" "}
              {data.meanings[0]?.definitions[0].example}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
