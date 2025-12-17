import { List, Card, Tag } from '../models/index.js';
import { StatusCodes } from 'http-status-codes';
import { BaseController } from './base.controller.js';

class ListController extends BaseController {
  constructor() {
    super(List);
    this.resourceName = 'List';
  }

  getAll = async (req, res) => {
    const includeOptions = [];
    const includes = req.query.include ? req.query.include.split(',') : [];

    if (includes.includes('cards')) {
      const includeCards = { model: Card, as: "cards" };
      if (includes.includes('tags')) {
        includeCards.include = [
          { model: Tag, as: "tags" }
        ];
      }
      includeOptions.push(includeCards);
    }

    const lists = await this.model.findAll({
      include: includeOptions
    });
    res.status(StatusCodes.OK).json(lists);
  }

  create = async (req, res) => {
    const list = await this.model.create(req.body);
    res.status(StatusCodes.CREATED).json(list);
  }

  getById = async (req, res) => {
    const list = await this.model.findByPk(req.params.id, {
      include: req.query.include ?? ""
    });
    if (!list) {
      return res.status(StatusCodes.NOT_FOUND).json({ error: 'List not found' });
    }
    res.status(StatusCodes.OK).json(list);
  }

  deleteById = async (req, res) => {
    const deletedCount = await this.model.destroy({ where: { id: req.params.id } });
    if (deletedCount === 0) {
      return res.status(StatusCodes.NOT_FOUND).json({ error: 'List not found' });
    }
    res.status(StatusCodes.NO_CONTENT).end();
  }

  update = async (req, res) => {
    const [updatedCount, updatedList] = await this.model.update(req.body, {
      where: { id: req.params.id },
      returning: true
    });
    if (updatedCount === 0) {
      return res.status(StatusCodes.NOT_FOUND).json({ error: 'List not found' });
    }
    const updatedItem = updatedList[0];
    res.status(StatusCodes.OK).json(updatedItem);
  }
}

const listController = new ListController();

export default listController;