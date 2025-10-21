const ExcelJS = require('exceljs');
const path = require("path")


exports.store = async (req, res) => {
    const { stateCode, zipCode } = req.body;
    const filePath = path.join(__dirname, 'tax.xlsx'); // Update with correct path
    const workbook = new ExcelJS.Workbook();

    try {
        // Load the workbook
        await workbook.xlsx.readFile(filePath);

        // Select the first worksheet
        const worksheet = workbook.worksheets[0];

        // Read data into JSON
        let data = [];
        worksheet.eachRow((row, rowNumber) => {
            if (rowNumber === 1) return; // Skip header row

            let rowData = {
                CountryCode: row.getCell(1).value, // Assuming it's in a Date format
                StateCode: row.getCell(2).value,
                ZipCode: row.getCell(3).value,
                City: row.getCell(4).value,
                Rate: row.getCell(5).value,
            };
            data.push(rowData);
        });
        if (stateCode && zipCode) {
            let filteredData = data.filter(row => row.StateCode === stateCode);
            filteredData = filteredData.filter(row => row.ZipCode == zipCode);
            let tax=filteredData[0];
            if(tax){
                return res.json({ message: "States fetched successfully", status: 200, success: true, tax})
            }            
            else{
            return res.json({ message: "No tax found", status: 404, success: false})
            }
        }
        else{
            return res.json({ message: "No tax found", status: 404, success: false})
        }
        return false;
    } catch (error) {
        console.error("Error reading Excel file:", error);
    }


}
