import { Tag } from '../models/tag.model.js';
import { StatusCodes } from 'http-status-codes';
import { BaseController } from './base.controller.js';

class TagController extends BaseController {
    constructor() {
        super(Tag);
        this.resourceName = 'Tag';
    }
    getAll = async (_req, res) => {
        const tags = await this.model.findAll();
        return res.json(tags);
    }

    create = async (req, res) => {
        try {
            const tag = await this.model.create(req.body)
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

    getById = async (req, res) => {
        const tag = await this.model.findByPk(req.params.id);
        if (!tag) {
            return res.status(StatusCodes.NOT_FOUND).json({ error: "Tag not found" });
        }
        return res.json(tag);
    }

    deleteById = async (req, res) => {
        const deletedCount = await this.model.destroy({ where: { id: req.params.id } });
        if (deletedCount === 0) {
            return res.status(StatusCodes.NOT_FOUND).json({ error: 'Tag not found' });
        }
        res.status(StatusCodes.NO_CONTENT).end();
    }

    update = async (req, res) => {
        const [updatedCount, updatedTag] = await this.model.update(req.body, {
            where: { id: req.params.id },
            returning: true
        });
        if (updatedCount === 0) {
            return res.status(StatusCodes.NOT_FOUND).json({ error: "Tag not found" });
        }
        const updatedItem = updatedTag[0];
        return res.json(updatedItem);
    }

    getCardsByTagId = async (req, res) => {
        const tagId = req.params.id;
        const result = await this.model.findByPk(tagId, {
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