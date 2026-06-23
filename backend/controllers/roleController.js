import { Role } from "../models/Role.js";

// @desc    Create a new role
// @route   POST /api/v1/role/create
// @access  Private/Admin
export const createRole = async (req, res) => {
    try {
        const { name, description } = req.body;

        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Role name is required"
            });
        }

        const existingRole = await Role.findOne({ name: name.trim() });
        if (existingRole) {
            return res.status(400).json({
                success: false,
                message: "Role already exists"
            });
        }

        const newRole = await Role.create({
            name: name.trim(),
            description: description ? description.trim() : ""
        });

        return res.status(201).json({
            success: true,
            message: "Role created successfully",
            role: newRole
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get all roles
// @route   GET /api/v1/role/all
// @access  Private/Admin
export const getRoles = async (req, res) => {
    try {
        const roles = await Role.find().sort({ createdAt: -1 });
        return res.status(200).json({
            success: true,
            roles
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get single role by ID
// @route   GET /api/v1/role/:id
// @access  Private/Admin
export const getRoleById = async (req, res) => {
    try {
        const { id } = req.params;
        const role = await Role.findById(id);

        if (!role) {
            return res.status(404).json({
                success: false,
                message: "Role not found"
            });
        }

        return res.status(200).json({
            success: true,
            role
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update a role
// @route   PUT /api/v1/role/update/:id
// @access  Private/Admin
export const updateRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;

        const role = await Role.findById(id);
        if (!role) {
            return res.status(404).json({
                success: false,
                message: "Role not found"
            });
        }

        if (name && name.trim() !== role.name) {
            const existingRole = await Role.findOne({ name: name.trim() });
            if (existingRole) {
                return res.status(400).json({
                    success: false,
                    message: "Role name already exists"
                });
            }
            role.name = name.trim();
        }

        if (description !== undefined) {
            role.description = description.trim();
        }

        await role.save();

        return res.status(200).json({
            success: true,
            message: "Role updated successfully",
            role
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Delete a role
// @route   DELETE /api/v1/role/delete/:id
// @access  Private/Admin
export const deleteRole = async (req, res) => {
    try {
        const { id } = req.params;
        const role = await Role.findById(id);

        if (!role) {
            return res.status(404).json({
                success: false,
                message: "Role not found"
            });
        }

        await Role.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Role deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
