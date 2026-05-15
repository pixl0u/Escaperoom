key1= 0
code = ""
back = 1
restart=false
const key = document.getElementById('key')
const door1 = document.getElementById('door1')
const laser = document.getElementById('laser')
const laser1 = document.getElementById('laser1')
const laser2 = document.getElementById('laser2')
const laser3 = document.getElementById('laser3')
const laser4 = document.getElementById('laser4')
const laser5 = document.getElementById('laser5')
const arrow1 = document.getElementById('arrow1')
const arrow2 = document.getElementById('arrow2')
const keypad = document.getElementById('keypad')
const message = document.getElementById('message')
const goal = document.getElementById('goal')
const start = document.getElementById('start')
const codes = document.getElementById('codes')
const coden = document.getElementById('coden')
const back1 = document.getElementById('background1')
const back2 = document.getElementById('background2')
const back3 = document.getElementById('background3')
const back4 = document.getElementById('background4')
const back5 = document.getElementById('background5')


key.addEventListener("click", function () {
       key1=1
       key.style.display = 'none'
    console.log(key1);
        }
    )

door1.addEventListener('click',function(){
    if (key1 == 1){
        door1.style.display = 'none'
        console.log('open');
        laser.style.display = 'block'
        arrow1.style.display = 'none'
        arrow2.style.display = 'none'
        goal.style.display = 'block'
        laser1.style.display = 'block'
        laser2.style.display = 'block'
        laser3.style.display = 'block'
        laser4.style.display = 'block'
        laser5.style.display = 'block'
        start.style.display = 'block'
         document.body.style.backgroundImage = 'url(content/empty-modern-interior-room-top-view-3d-illustration_672982-130.png)';
    }
})

if (restart==true){
    message.style.display = 'block'
    console.log('asd');
    
}

goal.addEventListener('mouseenter',function () {
    if (restart==false){
    console.log('goal');
     laser1.style.display = 'none'
        laser2.style.display = 'none'
        laser3.style.display = 'none'
        laser4.style.display = 'none'
        laser5.style.display = 'none'
        laser.style.display = 'none'
        start.style.display = 'none'
        goal.style.display = 'none'
        document.body.style.backgroundImage = 'url(content/126-scaled-e1730107803778.png)';
        keypad.style.display = 'block'
        codes.style.display = 'block'
        coden.style.display ='block'
        key1=2
    }
})
laser.addEventListener('mouseenter',function () {
    console.log('e');
      message.style.display = 'block'
      restart=true
})
laser1.addEventListener('mouseenter',function () {
    console.log('e');
      message.style.display = 'block'
      restart=true
})
laser2.addEventListener('mouseenter',function () {
    console.log('e');
     message.style.display = 'block'
      restart=true
})
laser3.addEventListener('mouseenter',function () {
    console.log('e');
      message.style.display = 'block'
      restart=true
})
laser4.addEventListener('mouseenter',function () {
    console.log('e');
     message.style.display = 'block'
      restart=true
})
laser5.addEventListener('mouseenter',function () {
    console.log('e');
      message.style.display = 'block'
      restart=true
})
start.addEventListener('mouseenter',function(){
    restart=false
    console.log('s');
    message.style.display = 'none'

})

arrow1.addEventListener('click', function () {
    console.log('hmm');
    
   if (back==1){
        back=2
          console.log(2);
          document.body.style.backgroundImage = 'url(content/KOeX2.jpg)';
     door1.style.display = 'none'
     key.style.display = 'none'
    }
 
   else if (back==2){
        back=3
          console.log(3);
          document.body.style.backgroundImage = 'url(content/R2wlQ.jpg)';
           
               door1.style.display = 'none'
                if (key1==1){
            key.style.display = 'none'
        }
        else{
        key.style.display = 'block';
        }
    }
   else if (back==3){
        back=1;
          console.log(1);
          document.body.style.backgroundImage = 'url(content/H5L1p.jpg)';
          door1.style.display = 'block'
       key.style.display = 'none'
    }

})
arrow2.addEventListener('click', function () {
    console.log('umm');
    
    if (back==1){
        back=3
          console.log(3);
          document.body.style.backgroundImage = 'url(content/R2wlQ.jpg)';
    door1.style.display = 'none'
     
        if (key1==1){
            key.style.display = 'none'
        }
        else{
        key.style.display = 'block';
        }
    }

 else if (back==2){
        back=1
          console.log(1);
          document.body.style.backgroundImage = 'url(content/H5L1p.jpg)';
          door1.style.display = 'block'
           key.style.display = 'none'
    }
 else if (back==3){
        back=2
          console.log(2);
          document.body.style.backgroundImage = 'url(content/KOeX2.jpg)';
     door1.style.display = 'none'
      key.style.display = 'none'
    }

})



document.addEventListener("keydown", function (event) {
        if (key1==2) {
            if (code.length < 4) {
                console.log('a');
                
                if (event.key == "1") {
                    code += "1"
                }
                else if (event.key == "2") {
                    code += "2"
                }
                else if (event.key == "3") {
                    code += "3"
                }
                else if (event.key == "4") {
                    code += "4"
                }
                else if (event.key == "5") {
                    code += "5"
                }
                else if (event.key == "6") {
                    code += "6"
                }
                else if (event.key == "7") {
                    code += "7"
                }
                else if (event.key == "8") {
                    code += "8"
                }
                else if (event.key == "9") {
                    code += "9"
                }
                else if (event.key == "0") {
                    code += "0"
                }
            }
            if (event.key == "Enter") {
                if (code == "3162") {
                    console.log(code) 
                    console.log("Right Password!")
                    coden.style.display ='none'
                     codes.style.display ='none'
                      keypad.style.display ='none'
                      document.body.style.backgroundcolor = 'black';
                       document.body.style.backgroundImage = 'url(content/Untitled.png)';
                      message.style.display = 'block'
                      message.innerHTML = 'You escaped!'

                }
                else {
                code = ""
                console.log("Wrong Password")
                console.log(code) 
                
                }
            }
        }
        
        coden.innerHTML = code
    })
        
