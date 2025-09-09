let age=document.getElementById('age')
        let hgt=document.getElementById('hgt')
        let wgt=document.getElementById('wgt')
        let btn=document.getElementById('btn')
        let res=document.getElementById('res')

        btn.addEventListener('click',function(event){
            event.preventDefault()
            let weg=parseFloat(wgt.value);
            let heg=parseFloat(hgt.value)/100;
            let bmi=Math.trunc(weg/(heg*heg));
            if(bmi<=18){
                res.textContent="Under Weight"
            }else if(bmi<=24){
                res.textContent="Normal Weight"
            }else if(bmi<=29){
                res.textContent="Over Weight"
            }else{
                res.textContent="Obesity"
            }
        })