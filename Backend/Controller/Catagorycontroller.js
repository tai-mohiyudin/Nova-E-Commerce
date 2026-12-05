import { Catagory } from "../model/CatagorySchema.js";

export const CreateCatagory = async(req,res)=>{
        try {
            const {name} = req.body

            if (!name) {
                return res.status(400).json({
                status: false,
                message: "Name required",
            });
        }

            const catagoryExist = await Catagory.findOne({name})
                    if (catagoryExist) {
                        return res.status(400).json({
                            status : true,
                            message : "Catagory Already Exist"
                        })
                    }

            const Catagory1 = await Catagory.create({name})
                    res.status(201).json({
                        status : true,
                        message : "Catagory Create Succsesfully",
                        data : Catagory1,
                    })

        } catch (error) {
                res.status(400).json({
                    status : false ,
                    message :`Error Geting CatagoryCreate ${error.message}`
                })
                console.log(error.message);
                
        }
}

export const GetCatagories = async (req, res) => {
    try {
        const categories = await Catagory.find();

        res.status(200).json({
            status: true,
            data: categories
        });

    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        });
    }
};