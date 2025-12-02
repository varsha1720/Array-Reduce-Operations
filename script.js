const numbers = [45, 67, 89, 12, 56, 90, 33, 48];

function loadData(){
    arrayElements.innerHTML = ``;
    // for(i = 0; i < numbers.length; i++)
    //     arrayElements.innerHTML += ${numbers[i]}, ;

    //map()
    numbers.map((ele)=>{arrayElements.innerHTML += `${ele},`;});
}

function calculate(){
    //SUM
    //let sum = 0;
    // for(i = 0; i < numbers.length; i++)
    //     sum += numbers[i];
    
    //numbers.map((ele)=>{sum+=ele;});
    let sum = numbers.reduce((sum, ele)=>sum += ele);

    //MAXIMUM ELEMENT
    //let max = 0;
    // for(i = 0; i < numbers.length; i++)
    //     if(max < numbers[i])
    //         max = numbers[i];

    //map with if()
    // numbers.map((ele)=>{
    //     if(max < ele) 
    //         max = ele;
    //     });

    //map with conditional statement
    // numbers.map((ele)=>{
    //     max = (max < ele)? ele : max;
    //     });
    let max = numbers.reduce((max, ele)=>(max < ele)? ele: max);
    

    //MINIMUM ELEMENT
    //let min = numbers[0];
    // for(i = 0; i < numbers.length; i++)
    //     if(min > numbers[i])
    //         min = numbers[i];

    //map with if()
    // numbers.map((ele)=>{
    //     if(min > ele)
    //         min = ele;
    // });

    //map with conditional statement
    // numbers.map((ele)=>{
    //     min = (min > ele)? ele : min;
    // });

    let min = numbers.reduce((min, ele)=>(min > ele)? ele: min);

    //AVERAGE
    let avg = (sum / numbers.length).toFixed(2);

    //COUNT
    let count = numbers.length;

    let result = [
        {op: "Sum", res: sum},
        {op: "Maximum", res: max},
        {op: "Minimum", res: min},
        {op: "Average", res: avg},
        {op: "Count", res: count}
    ];
    tableRows.innerHTML = ``;
    result.map((row)=>{
        tableRows.innerHTML += `<tr>
                                    <td>${row.op}</td>
                                    <td>${row.res}</td>
                                </tr>`;
    });
}