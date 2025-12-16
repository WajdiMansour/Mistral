import { Card } from "../models/card.model.js";
import { StatusCodes } from "http-status-codes";
import { BaseController } from './base.controller.js';

class CardController extends BaseController {
  constructor() {
    super(Card);
    this.resourceName = 'Card';
  }

  getAll = async (req, res) => {
    const listId = parseInt(req.query.list_id);
    const whereClause = listId ? { list_id: listId } : {};

    const cards = await this.model.findAll({
      where: whereClause,
      include: req.query.include ?? "",
    });
    return res.json(cards);
  }

  create = async (req, res) => {
    const card = await this.model.create(req.body);
    return res.status(StatusCodes.CREATED).json(card);
  }

  getById = async (req, res) => {
    const card = await this.model.findByPk(req.params.id, {
      include: req.query.include ?? "",
    });
    if (!card) {
      return res.status(StatusCodes.NOT_FOUND).json({ error: "Card not found" });
    }
    return res.json(card);
  }

  deleteById = async (req, res) => {
    const deletedCount = await this.model.destroy({ where: { id: req.params.id } });
    if (deletedCount === 0) {
      return res.status(StatusCodes.NOT_FOUND).json({ error: "Card not found" });
    }
    res.status(StatusCodes.NO_CONTENT).end();
  }

  update = async (req, res) => {
    const [updatedCount, updatedCard] = await this.model.update(req.body, {
      where: { id: req.params.id },
      returning: true,
    });
    if (updatedCount === 0) {
      return res.status(StatusCodes.NOT_FOUND).json({ error: "Card not found" });
    }
    const updatedItem = updatedCard[0];
    return res.json(updatedItem);
  }
}

const cardController = new CardController();

export default cardController;