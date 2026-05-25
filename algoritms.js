function linearSearch(arr, target){

    for(let i=0;i<arr.length;i++){

        if(
            arr[i].name
            .toLowerCase()
            ===
            target.toLowerCase()
        ){

            return arr[i];
        }
    }

    return null;
}

function bubbleSort(arr){

    let n = arr.length;

    for(let i=0;i<n;i++){

        for(let j=0;j<n-i-1;j++){

            if(
                arr[j].price >
                arr[j+1].price
            ){

                let temp = arr[j];

                arr[j] = arr[j+1];

                arr[j+1] = temp;
            }
        }
    }

    return arr;
}

module.exports = {

    linearSearch,
    bubbleSort
};