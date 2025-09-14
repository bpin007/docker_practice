const User = require("../model/userDetailsModel"); 


 const saveUser = async (req, res) => {
    try {
        const { name, age, email } = req.body

        const newUser = new User({
            name,
            email,
            age
        })

        await newUser.save()

        res.status(200).json({ message: "user details saved successfully", data: newUser })

    } catch (error) {
        res.status(500).json({ message: "Failed to save user details", success: false })
    }

}

 const editUSer = async (req, res) => {

    try {
        const { id } = req.params
        // const {name,age,email} = req.body

        // const user = await User.findById(id)

        const updatedUser = await User.findByIdAndUpdate(id, req.body, {
            new: true,
            runValidators: true,
        })

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found", success: false });
        }

        res.status(200).json({
            message: "User updated successfully",
            success: true,
            data: updatedUser,
        });


    } catch (error) {
        res
            .status(500)
            .json({ message: "Failed to update user details", success: false, error: error.message });
    }
}

const getAllUsers = async(req, res) => {  
    try {
        const allUsers = await User.find(); 
        res.status(200).json({
            message: "All users fetched successfully",
            data: allUsers,
            count: allUsers.length  
        });
    } catch(error) {
        console.error("Error fetching users:", error);
        res.status(500).json({
            message: "Error fetching users", 
            error: error.message
        });
    }
}

module.exports = {saveUser,editUSer,getAllUsers}