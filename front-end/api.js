const BASE_URL = "https://nova-e-commerce-91we.onrender.com/api/v1" || "http://localhost:5173/api/v1"

// catagory

export const createcategory = async(obj)=>{
    const res = await fetch(`${BASE_URL}/CreateCatagory`,{
        method : "POST",
        headers : {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify(obj)
    })
    const response = await res.json()
    return response
  }

export const getCategories = async () => {
    const res = await fetch(`${BASE_URL}/Catagories`);
    return await res.json();
};

//CreateProduct

export const CreateProduct = async(obj)=>{

    const res = await fetch(`${BASE_URL}//CreateProduct`,{
        method : "POST",
        headers : {
            "Content-Type": "application/json"
        },
         body: JSON.stringify(obj)
    });
    return await res.json()
}

// GetProduct
export const getProducts = async () => {
    const res = await fetch(`${BASE_URL}/Products`);

    return await res.json();
};

// Update
export const updateProduct = async (id, obj) => {
    const res = await fetch(`${BASE_URL}/UpdateProduct/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(obj)
    });

    return await res.json();
};

// Delete
export const deleteProduct = async (id) => {
    const res = await fetch(`${BASE_URL}/DeleteProduct/${id}`, {
        method: "DELETE"
    });

    return await res.json();
};


// register

export const registerUser = async (form) => {
    const res = await fetch(`${BASE_URL}/Register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
    });

    return await res.json();
};

// login

export const loginUser = async (form) => {
    const res = await fetch(`${BASE_URL}/Login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
    });

    return await res.json();
};