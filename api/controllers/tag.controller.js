import { Tag } from '../models/tag.model.js';
import { StatusCodes } from 'http-status-codes';
import { BaseController } from './base.controller.js';

class TagController extends BaseController {
    constructor() {
        super(Tag);
        this.resourceName = 'Tag';
    }
    async getAll(_req, res) {
        const tags = await Tag.findAll();
        return res.json(tags);
    }

    async create(req, res) {
        try {
            const tag = await Tag.create(req.body)
            return res.status(StatusCodes.CREATED).json(tag);
        } catch (error) {
            if (error.name === 'SequelizeUniqueConstraintError') {
                return res.status(StatusCodes.CONFLICT).json({
                    error: error.errors[0].message || "Duplicate entry"
                });
            }
            throw new Error("Internal Server Error !");
        }
    }

    async getById(req, res) {
        const tag = await Tag.findByPk(req.params.id);
        if (!tag) {
            return res.status(StatusCodes.NOT_FOUND).json({ error: "Tag not found" });
        }
        return res.json(tag);
    }

    async deleteById(req, res) {
        const deletedCount = await Tag.destroy({ where: { id: req.params.id } });
        if (deletedCount === 0) {
            return res.status(StatusCodes.NOT_FOUND).json({ error: 'Tag not found' });
        }
        res.status(StatusCodes.NO_CONTENT).end();
    }

    async update(req, res) {
        const [updatedCount, updatedTag] = await Tag.update(req.body, {
            where: { id: req.params.id },
            returning: true
        });
        if (updatedCount === 0) {
            return res.status(StatusCodes.NOT_FOUND).json({ error: "Tag not found" });
        }
        const updatedItem = updatedTag[0];
        return res.json(updatedItem);
    }

    async getCardsByTagId(req, res) {
        const tagId = req.params.id;
        const result = await Tag.findByPk(tagId, {
            include: "cards"
        });
        if (!result) {
            return res.status(StatusCodes.NOT_FOUND).json({ error: "Tag not found" });
        }
        return res.json(result.cards);
    }
}

const tagController = new TagController();

export default tagController;