function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const loadlesson = ()=>{
    const url = 'https://openapi.programming-hero.com/api/levels/all'
    fetch(url)
    .then(res=>res.json())
    .then((data)=>{
        console.log(data)
        displaylesson(data.data)
    })
}
const managespinner = (status)=>{
  if(status == true){
      document.getElementById('spinner').classList.remove('hidden')
      document.getElementById('word-container').classList.add('hidden')
    
  }
  else{
          document.getElementById('spinner').classList.add('hidden')
      document.getElementById('word-container').classList.remove('hidden')
    
  }
  
}
const loadwords =(id)=>{
  managespinner(true)
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
    .then(res =>res.json())
    .then((json)=>{
      removeactive();
      const lessonbtn = document.getElementById(`lesson-btn-${id}`)
      lessonbtn.classList.add('active')
       displaylevelword(json.data)
})
}

const removeactive = ()=>{
const lessonbtn = document.querySelectorAll('.lesson-btn')
lessonbtn.forEach((btn)=>{
    btn.classList.remove('active')
})
}


const displaylevelword = (words)=>{


    const container = document.getElementById('word-container')
    container.innerHTML = ''
    if(words.length === 0){
         container.innerHTML = `<section class="w-11/12 bg-[#f8f8f8] p-10 mx-auto my-10 rounded-xl text-center ">
      <i class="fa-solid fa-triangle-exclamation text-8xl"></i>
  <p class="font-bangl font-light">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
  <h1 class="font-bangla text-5xl text-center mt-5">নেক্সট Lesson এ যান</h1>


</section>`

managespinner(false)
        return;
    }
  
    for(let word of words){
        const div = document.createElement('div')
        div.innerHTML = `<div class="card w-96 bg-base-100 card-lg shadow-sm">
  <div class="card-body">
   <div class = "text-center">
    <h2 class="card-title text-center justify-center">${word.word? word.word : 'শব্দ পাওয়া যায়নি'}</h2>
    <p>meaning/pronunciation</p>
    <p>${word.meaning? word.meaning : 'অর্থ পাওয়া যায়নি'}/${word.pronunciation? word.pronunciation : 'প্রদত্ত নাই'} </p>

   </div>
    <div class="card-actions flex justify-between">
      <button onclick="loadworddetails(${word.id})" class="btn btn-primary bg-blue-300 "style="border: 1px; border-radius: 50%; ">
        <i class="fa-solid fa-info text-black"></i>
      </button>
      <button onclick = "pronounceWord('${word.word}')" class="btn btn-primary bg-blue-300 " style="border: 1px; border-radius: 50%; ">
        <i class="fa-solid fa-volume-high text-black"></i>
      </button>
    </div>

  </div>
</div>
        `
        container.appendChild(div);
    }
    managespinner(false)
};
const displaylesson=(lessons)=>{
    const p = document.getElementById('lesson-container')
    p.innerHTML = ''
for(let lesson of lessons){
        const c = document.createElement('div')
    c.innerHTML=` <button id = "lesson-btn-${lesson.level_no}" onclick="loadwords(${lesson.level_no})" class=" lesson-btn text-[#422ad5] btn btn-primary btn-outline hover:text-white">
          <i class="fa-brands fa-leanpub"></i> Lesson ${lesson.level_no}
                  </button>`
    p.appendChild(c)
}

}

const loadworddetails= async(id)=>{
  const url =`https://openapi.programming-hero.com/api/word/${id}`
  const res = await fetch(url)
  const data = await res.json()
  displayworddetails(data.data)
}

const displayworddetails = (word)=>{
const detailbox = document.getElementById('details-container')
detailbox.innerHTML = ` <div class="">
<h2 class="text-2xl font-bold">(${word.word}   <i class="fa-solid fa-microphone-lines"></i>  : ${word.pronunciation})</h2>
    </div>
    <div class="">
<h2 class=" font-bold">meaning</h2>
<p>${word.meaning}</p>
    </div>
    <div class="">
<h2 class=" font-bold">Example</h2>
<p>${word.sentence}</p>
    </div>
    <div class="">
<h2 class=" font-bold">Synonyms</h2>
<span class="btn">${word.synonyms[0]? word.synonyms[0] : 'No Synonyms Found'}</span>
<span class="btn">${word.synonyms[1]?word.synonyms[1] : 'No Synonyms Found'}</span>
<span class="btn">${word.synonyms[2]?word.synonyms[2] : 'No Synonyms Found'}</span>

    </div>

  </div>
    <div class="modal-action">
      <form method="dialog">
        <!-- if there is a button in form, it will close the modal -->
     <button class="btn btn-soft btn-primary">Complete Learning</button>

      </form>`
document.getElementById('wordmodal').showModal();
}
loadlesson();

// parent container e click dhore rakha
document.getElementById('lesson-container').addEventListener('click', function (e) {
  if (e.target.closest('.lesson-btn')) {   // শুধুমাত্র lesson-btn class er button click hole
    document.getElementById('notselected').style.display = 'none';
  }
});



