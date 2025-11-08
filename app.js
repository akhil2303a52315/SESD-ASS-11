import './style.css';
import { ExpenseTracker } from './modules/ExpenseTracker.js';
import { StorageManager } from './modules/StorageManager.js';
import { UIManager } from './modules/UIManager.js';
import { ChartManager } from './modules/ChartManager.js';

const storage = new StorageManager();
const ui = new UIManager();
const chart = new ChartManager();
const tracker = new ExpenseTracker(storage, ui, chart);

tracker.init();
