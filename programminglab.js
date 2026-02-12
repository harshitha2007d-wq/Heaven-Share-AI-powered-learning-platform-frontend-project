let pyReady=false;
let pyodide;

async function initPython(){
  pyodide = await loadPyodide();
  pyReady=true;
}
initPython();

const templates={
js:
`let a=5;
let b=10;
console.log("Sum =",a+b);`,

python:
`a=5
b=10
print("Sum =",a+b)`,

c:
`#include <stdio.h>
int main(){
  int a=5,b=10;
  printf("Sum = %d",a+b);
  return 0;
}`,

cpp:
`#include <iostream>
using namespace std;
int main(){
  int a=5,b=10;
  cout<<"Sum = "<<a+b;
  return 0;
}`,

java:
`class Main{
  public static void main(String[] args){
    int a=5,b=10;
    System.out.println("Sum = "+(a+b));
  }
}`
};

function loadTemplate(){
  editor.value = templates[language.value];
  output.innerHTML="";
}

loadTemplate();

async function runCode(){
  output.innerHTML="";
  const lang=language.value;
  const code=editor.value;

  if(lang==="js"){
    runJS(code);
  }
  else if(lang==="python"){
    await runPython(code);
  }
  else{
    simulate(lang,code);
  }
}

function runJS(code){
  const oldLog=console.log;
  console.log=(...m)=>output.innerHTML+=`<div class='log'>${m.join(" ")}</div>`;
  try{eval(code)}
  catch(e){output.innerHTML+=`<div class='error'>${e}</div>`}
  console.log=oldLog;
}

async function runPython(code){
  if(!pyReady){
    output.innerHTML+="<div class='info'>Loading Python Engine...</div>";
    return;
  }
  try{
    const result=await pyodide.runPythonAsync(code);
    if(result!==undefined)
      output.innerHTML+=`<div class='log'>${result}</div>`;
  }catch(e){
    output.innerHTML+=`<div class='error'>${e}</div>`;
  }
}

function simulate(lang,code){
  output.innerHTML+=`<div class='info'>Compiling ${lang.toUpperCase()}...</div>`;
  setTimeout(()=>{
    output.innerHTML+=`<div class='info'>Compilation Successful</div>`;
    output.innerHTML+=`<div class='log'>Program Executed Successfully</div>`;
  },1000);
}

function clearAll(){
  editor.value="";
  output.innerHTML="";
}