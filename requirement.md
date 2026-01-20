This repository will in the future be used to build and deploy a browser game that can be played on any device with a web browser.
The game will be a simple 2D puzzle game where called "Une-Zip". The aim is for players to compete against each other to complete the puzzle in the shortest time.
We will be generating a new puzzle every day for players to compete on (every player will see the same puzzle) and we will be using a leaderboard to track the fastest times against the users. I would like to link this to linkedin to allow users to login and compete against their friends and maybe even share their results on social media.
Rules:
- In this game the player will be shown a NxM grid of squares. 
- Each square is either empty or contains a number. 
-The numbers in the grid will start from 1 upto L (where L is configurable). I shall call these numbers as checkpoint-numbers.
- The player needs to start at 1 and draw a path to the next number (ie 2, then 3, then 4, etc).
- The player needs to end at L.
- The path drawn by the player should be a continuous path that does not cross over itself.
- The player can only move up, down, left or right from current square/position.
- The final path drawn by the player should cover all the squares in the grid.
- The player must move from 1 to L in the right sequence, ie they cannot skip numbers or move to cells that they have already visited.

Additional Functional requirements
- The puzzle should be solvable by a human player in a reasonable amount of time and we will need to generate a new puzzle every day.
- We should be able to configure the size of the grid and the number of checkpoint-numbers in the grid.
- The player should be able to login to the game using their LinkedIn account.
- The player should be able to share their results on social media.
- The player should be able to see the leaderboard and compare their results with their friends.
- The player should be able to see the puzzle and the path they have drawn if they log back in on the same day they played the game
- We should show a timer on the top while the player is playing the game and show the time taken to complete the puzzle when the player finishes the game.



