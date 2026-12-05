import { Product } from "../model/ProuductSchema.js"

export const ProductCreate = async(req,res)=>{
    try {

        const {name,price,description,image,categoryID} = req.body
            if (!name,!price,!description) {
                return res.status(400).json({
                    status : false,
                    message : "Please All Fill Field"
                })
            }

            const Product1 = await Product.create({
                name,price,description,image,categoryID
            })
            res.status(200).json({
                status : true,
                message : "Product Create Sucssesfully",
                data : Product1
            })

        
    } catch (error) {
          console.log(`Error In Create Product ${error.message}`);
          
    }
}

// GET PRODUCT

export const GetProducts = async (req, res) => {
    try {

        const products = await Product.find();

        res.status(200).json({
            status: true,
            data: products
        });

    } catch (error) {

        res.status(500).json({
            status: false,
            message: ` hyy ${error.message}`
        })

    }
};



export const UpdateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      {
        new: true,
        runValidators: true
      }
    );

    if (!product) {
      return res.status(404).json({
        status: false,
        message: "Product not found"
      });
    }

    res.status(200).json({
      status: true,
      message: "Product Updated Successfully",
      data: product
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message
    });
  }
};


export const DeleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                status: false,
                message: "Product Not Found"
            });
        }

        await Product.findByIdAndDelete(id);

        res.status(200).json({
            status: true,
            message: "Product Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        });
    }
};