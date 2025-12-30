
                //Part A
    //1.
    const companyName = "Karibu Groceries LTD";
    const minimumTonnage = 1000;
    const isOperational = true;
    let managerName;
    let closedBranches = null;

    //2.
    console.log(typeof companyName);
    console.log(typeof minimumTonnage);
    console.log(typeof isOperational);
    console.log(typeof managerName);
    console.log(typeof closedBranches);

    //3.
    //Used const for companyName because it's value does not change throughout since it's company name
    //Used const for minimumTonnage because it represents a fixed business rule
    //Used const for isoperational because it's the current operational status
    /*
        Used let for managerName because this name will change at any time
        incase the manager leaves Karibu Groceries there will be another to replace 
        the manager with a different name and I can be able to reassign the variable with
        another name
    */
   // Used let for closedBranches because the value may change over time depending on the branch status 


                //Part B

   //4.
   let dealerNameInput = " james BOND ";

   //5.
   let cleanedName = dealerNameInput.trim();
   
   let cleanDealerName = cleanedName.toLowerCase().split(" ").map(word=>word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
   console.log(`Cleaned Dealer Name: ${cleanDealerName}`);

   //6.
   let validationCheck = (cleanDealerName.length >= 2) && (cleanDealerName !== "");
   
    if(validationCheck)
   {
        console.log(`Valid dealer name`);
   }else{
        console.log(`Invalid dealer name`);
   }



                    //Part C
        //7.
        let userRole = 'Sales Agent';
        let procurementTonnage = 1500;
        let produceType = 'Beans';
        let costInUgx = '50000';

        let cost = Number(costInUgx);

        //8.
        if(userRole === 'Sales Agent')
        {
            console.log("No sales agent is allowed to record any produce entry");
        }else if(procurementTonnage < 1000)
        {
            console.log("Tonnage must not be less than 1000kg");
        }else if(cost < 10000)
        {
            console.log("Cost must not be less than 5 digits");
        }else
        {
            console.log("Allowed to record produce entry");
        }
       

        //9.
        if((procurementTonnage >= 1000) && (cost >= 10000))
        {
            console.log(`Procurement record valid`);
        }else
        {
            console.log(`Procurement record invalid`);
        }


                        //Part D
        
        //10.
        let kglProduce = ['Beans','Grain Maize','Cow peas','G-nuts','Soybeans'];

        //11.
        kglProduce.push('Green Peas');
       
        kglProduce.shift();

        let include = kglProduce.includes('G-nuts');
        console.log(include);
        
        console.log(kglProduce);
        console.log(`Array length: ${kglProduce.length}`);

        //12.
        let branch2Produce = ['Maize', 'Beans'];

        let allProduce = kglProduce.concat(branch2Produce);
        console.log(allProduce);




