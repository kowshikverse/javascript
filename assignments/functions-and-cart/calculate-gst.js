function gst(sal){
    const totalGst = sal * 0.18;
    console.log("GST:", totalGst);
    console.log("Total with GST:", sal + totalGst);
}
gst(1000);