            
            //Part A
        //1.
        let procurementRecord = [
        {id:1000, dealerName:"John", produceType:'Beans', tonnageInKgs:1000, costInUgx:5000000, procurementDate: new Date("2025-12-01")},
        {id:1001, dealerName:"Mary", produceType:'Maize', tonnageInKgs:1200, costInUgx:4800000, procurementDate: new Date("2025-12-04")},
        {id:1002, dealerName:"Jacob", produceType:'Cow peas', tonnageInKgs:2000, costInUgx:10000000, procurementDate: new Date("2025-12-07")},
        {id:1003, dealerName:"Paul", produceType:'G-nuts', tonnageInKgs:980, costInUgx:5880000, procurementDate: new Date("2025-12-09")},
        {id:1004, dealerName:"James", produceType:'Rice', tonnageInKgs:1500, costInUgx:6000000, procurementDate: new Date("2025-12-12")},
        {id:1005, dealerName:"Titus", produceType:'Soybeans', tonnageInKgs:1300, costInUgx:7800000, procurementDate: new Date("2025-12-15")},
    ];

    //2.
    let costKg = procurementRecord.map((cost)=>{
       
        return{
            id: cost.id,
            dealerName: cost.dealerName,
            produceType: cost.produceType,
            tonnageInKgs: cost.tonnageInKgs,
            costInUgx: cost.costInUgx,
            procurementDate: cost.procurementDate,
            costPerKg: cost.costInUgx / cost.tonnageInKgs
        };
    });

    // console.log(costKg);


    //3.
    let filtered = procurementRecord.filter((filteredtonnage)=>{
        return filteredtonnage.tonnageInKgs >= 1000;
    });
    let filteredlength = filtered.length;
    console.log(filtered);
    console.log(`Length: ${filteredlength}`);

    
    //4.
    let totalTonnage = procurementRecord.reduce((total, tonnage)=>{
        return total + tonnage.tonnageInKgs;
    },0);
    

    let totalCost = procurementRecord.reduce((total,cost)=>{
        return total + cost.costInUgx;
    },0);

    console.log(`Total tonnage: ${totalTonnage}`);
    console.log(`Total cost: ${totalCost}`);



                            //Part B
    //5.

    function getUniqueDealers(records)
    {
        let dealerSet = new Set(records.map((record)=>record.dealerName));

        return Array.from(dealerSet);

    }

    let uniqueDealers = getUniqueDealers(procurementRecord);
    console.log(uniqueDealers);


    //6.

    let authorizedRoles = new Set();
    
    authorizedRoles.add("Manager");
    authorizedRoles.add("Director");
    console.log(authorizedRoles);

    function isAuthorizedForProcurement(userRole)
    {
       return authorizedRoles.has(userRole);
       
    }

    console.log(isAuthorizedForProcurement("Manager"));
    console.log(isAuthorizedForProcurement("Sales Agent"));
    console.log(isAuthorizedForProcurement("Director"));


                            //Part C
    //7.

    let kglPriceList = new Map();
    
    kglPriceList.set("Beans", 5500);
    kglPriceList.set("Grain Maize", 4800);
    kglPriceList.set("Cow peas", 6000);
    kglPriceList.set("G-nuts", 7200);
    kglPriceList.set("Soybeans", 5800);
    console.log(kglPriceList);

    
    //8.

    function calculateSaleTotal(produceName = "", tonnageInKgs = 0)
    {
        let price = kglPriceList.get(produceName);
        
        let check = kglPriceList.has(produceName);

        if(check === false)
        {
            return "Price not found";
        }

        return price * tonnageInKgs;

    }

    console.log(calculateSaleTotal("Beans", 1000));
    console.log(calculateSaleTotal("Rice", 980));
    console.log(calculateSaleTotal("Cow peas", 1500));
    console.log(calculateSaleTotal("Maize", 1000));


    //9.

    for(let [name, price] of kglPriceList)
    {
       console.log(`Produce: ${name}, Price per Kg: ${price} UgX`);
    }


    let priceArray = Array.from(kglPriceList.values());
    console.log(priceArray);

    let highestPrice = priceArray.reduce((max, current)=>{
        return current > max ? current : max;
    });

    console.log(highestPrice);

    

    
    

    