import { useState } from 'react'

import './App.css'
import { OpenAI } from 'openai'

function App() {
  const[inputText,setInputText] = useState("")
  const[translatedText,setTranslatedText] = useState("")
  const[targetLanguage,setTargetLanguage] = useState("Tamil")
 
  const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY,
    dangerouslyAllowBrowser: true,
  });

  const handleTranslateText = async () => {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",  // or "gpt-4o-mini"
        messages: [
          {
            role: "system",
            content: `You are a translator. Translate the given English text to ${targetLanguage}.`,
          },
          { role: "user", content: inputText },
        ],
      });

      setTranslatedText(response.choices[0].message.content);
    } catch (error) {
      console.error(error);
      setTranslatedText("Error occurred while translating.");
    }
  };

  // const handleTranslateText = () => {
  //   alert(`${inputText} ${targetLanguage}`)
  // }

  return (
   <div className="p-5 mt-[5%] ml-[5%] border border-gray-300 rounded-lg w-[500px] shadow-lg">
    <h1 className='text-center text-gray-800' > Translation App</h1>
<textarea
  className="w-full p-2.5 rounded border border-gray-300 mb-2.5 text-base"
  rows="6"
  placeholder="Enter text to translate" value={inputText} onChange={(event) => setInputText(event.target.value)}
></textarea>

<select className='w-full p-2.5 rounded border  border-gray-300 mb-2.5 text-base'  value={targetLanguage} onChange={(event) => setTargetLanguage(event.target.value)}>
<option value="Tamil">Tamil</option>
<option value="kannada">Kannada</option>
<option value="Hindi">Hindi</option>
<option value="French">French</option>
<option value="chinese">Chinese</option>
<option value="German"> German</option>
</select>

<button className='w-full p-2.5 text-white rounded-sm border-none bg-[#007bff] text-base cursor-pointer mb-2.5 ' onClick={handleTranslateText}> Translate </button>
<h2 className="text-[#333] mb-2.5">Translated Text:</h2>
<p className="bg-[#f9f9f9] p-2.5 rounded-sm border border-[#ccc] min-h-[70px]">
{translatedText}
</p>
   </div>
  )
}

export default App
