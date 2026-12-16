const healthcheck=(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Apply track API is running successfully"
    });
};
export {healthcheck};