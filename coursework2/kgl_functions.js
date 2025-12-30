
            //Part A
    //1.
    function calculateProcurementCost(tonnageInKg, pricePerKg)
    {
        if((typeof tonnageInKg !== "number") || (typeof pricePerKg !== "number") || (tonnageInKg < 0) || (pricePerKg < 0))
        {
            return "Invalid input";
        }
        
        return tonnageInKg * pricePerKg;
    }
    
    console.log(calculateProcurementCost(12, 4000));


    //2.
    let validateBuyerName = (buyerName)=>{
        if((buyerName.length >= 2) && (buyerName !== ""))
        {
            return true;
        }else{
            return false;
        }
    }

    console.log(validateBuyerName("Hermela"));

    //3.
    function checkUserAuthorization(role)
    {
        switch(role)
        {
            case 'Manager':
                return "Procurement and sales";
            case 'Sales Agent':
                return "Sales only";
            case 'Director':
                return "View aggregations";
            default:
                return "Unauthorized";
        }
    }

    console.log(checkUserAuthorization('Sales Agent'));


                        //Part B
    //4.

    function createSalesRecord(produceName, tonnage, buyerName, amountPaid)
    {
        return {
            id: Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000 , 
            produceName: produceName,
            tonnageInKgs: tonnage,
            buyerName: buyerName,
            amountPaid: amountPaid,
            saleDate: new Date(),
            isCreditSale: false
        };
    }

    // console.log(createSalesRecord('Beans', 1000, "John", 5000000));


    //5.

    let salesRecord = createSalesRecord('Beans', 1000, "John", 5000000);
    console.log(salesRecord);

    salesRecord.branch = "Maganjo";
    console.log(salesRecord);

    salesRecord.isCreditSale = true;
    console.log(salesRecord);

    salesRecord["dueDate"] = new Date("2026-01-02");
    console.log(salesRecord);

    console.log(Object.keys(salesRecord));


    //6.

    for(let sales in salesRecord)
    {
        console.log(`Property: ${sales}, Value: ${salesRecord[sales]}`);
    }


                        //Part C
    //7.
    let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];
    let totalTonnage = 0;
    let averageDailyTonnage = 0;
    
    for(let i = 0; i<weeklyTonnage.length; i++)
    {
        totalTonnage += weeklyTonnage[i];
        averageDailyTonnage = totalTonnage / weeklyTonnage.length;
    }

    console.log(`Total tonnage: ${totalTonnage}`);
    console.log(`Average daily tonnage: ${averageDailyTonnage}`);


    //8.
    let sales = [
        {produceName: 'Beans', tonnageInKgs: 1000, buyerName: "John", amountPaid: 1000000, isCreditSale: true},
        {produceName: 'Maize', tonnageInKgs: 1200, buyerName: "Titus", amountPaid: 3600000, isCreditSale: true},
        {produceName: 'Soybeans', tonnageInKgs: 1500, buyerName: "Jim", amountPaid: 7500000, isCreditSale: true},
        {produceName: 'G-nuts', tonnageInKgs: 980, buyerName: "Nasser", amountPaid: 5880000, isCreditSale: false},
        {produceName: 'Cow peas', tonnageInKgs: 2000, buyerName: "James", amountPaid: 10000000, isCreditSale: true}
    ];

    let creditSaleCount = 0;

    for(let sale of sales)
    {
        if(sale.isCreditSale === true)
        {
            creditSaleCount++;
        }else{
            continue;
        }
        
    }

    console.log(`Total credit sales: ${creditSaleCount}`);


    //9.
    let inventory = [
        {name: 'Beans', tonnage: 500},
        {name: 'Maize', tonnage: 0},
        {name: 'G-nuts', tonnage: 300}
    ];

    let found = false;

    for(let item of inventory)
    {
        if(item.tonnage === 0)
        {
           found = true;
           console.log(`Manager Alert: ${item.name} is out of stock`);
           break;
        }
    }

   
    