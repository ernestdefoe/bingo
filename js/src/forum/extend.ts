import Extend from 'flarum/common/extenders';
import Discussion from 'flarum/common/models/Discussion';
import BingoPost from './components/BingoPost';
import { ResultNotification, ReviewNotification } from './notifications';

// Pages, the card and the forms are one chunk (play), fetched when first opened.
const page = (name: 'HubPage' | 'GamePage') => () => import('./play').then(async (play) => (await play.loadCore(), { default: play[name] }));

export default [
  new Extend.Routes().add('bingo', '/bingo', page('HubPage')).add('bingo.game', '/bingo/:id', page('GamePage')),

  new Extend.PostTypes().add('bingo', BingoPost),

  new Extend.Notification().add('bingoReview', ReviewNotification).add('bingoResult', ResultNotification),

  new Extend.Model(Discussion).attribute('bingoGames').attribute<boolean>('canStartBingo'),
];
