function processing(){let input = document.getElementById('input').value;
    let display = document.getElementById('display');
    let result = '';
    let count = 1;
    for(let i = 0; i < input.length;i++){if(input[i] === input[i + 1])
    {count++;}
    else{result = result + count + input[i];
        count = 1;
    }
    }
   display.value = result;
}