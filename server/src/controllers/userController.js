const User = require("../models/userModel")
const createError = require('http-errors')
const { successResponse } = require("./responseController")


const getUser = async(req, res, next)=>{
    try {
        const search = req.query.search || ''
        const page = Number(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 2

        const searchRE = new RegExp('.*' + search + '.*','i')
        const filter = {
            isAdmin: {$ne: true},
            $or:[
                {
                    name:{$regex: searchRE},
                    email:{$regex: searchRE},
                    phone:{$regex: searchRE}
                }
            ]
        };
        const options = {password: 0}


        
        const users = await User.find(filter, options)
        .limit(limit)
        .skip((page - 1) * limit)
        const count = await User.find(filter).countDocuments()
        if(!users){
            throw createError(404, 'No user found')
        }
        return successResponse(res,{
        statusCode: 200,
        message: 'Users fetched successfully',
        payload:{
            users,
            Pagination: {
                totalPages: Math.ceil(count / limit),
                currentPage: page,
                nextPage: (page * limit < count) ? page + 1 : null,
                prevPage: (page > 1) ? page - 1 : null
        }
        }
    })
    } catch (error) {
        next(error)
    }
}

const getUserbyId = async(req, res, next)=>{
    try {
        const { id } = req.params
        const user = await User.findById(id,{password: 0})
        return successResponse(res,{
            statusCode: 200,
            message: 'User found',
            payload:{
                user
            }
        })
    } catch (error) {
        next(error)
    }
}
const createUser = async(req, res)=>{
    let {name, phone, email, password,} = req.body

    const newUser = await new User({
        name,
        phone,
        email,
        password
    }).save()

    res.status(200).send(newUser)
}

const updateUser = async(req, res)=>{
    let { id } = req.params
    let {name, phone, email, } = req.body
    const updated = await User.findOneAndUpdate(
        {_id: id},
        {$set:{name, phone, email}},
        {new: true}
    )
    res.status(200).send(updated)
}

const deleteUser = async(req, res)=>{
    let { id } = req.params
    const deleted = await User.findByIdAndDelete(id, {password: 0})
    return successResponse(res,{
        statusCode: 200,
        message: 'Deleted successfully',
        payload:{
            deleted
        }
    })
}

module.exports = {
    getUser,
    getUserbyId,
    createUser,
    updateUser,
    deleteUser
}