#!/bin/bash
echo '###########################################'
echo '        copying and installing NVM!'
echo '###########################################'
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash   # retrieve nvm and install it. 

export NVM_DIR="$([ -z "${XDG_CONFIG_HOME-}" ] && printf %s "${HOME}/.nvm" || printf %s "${XDG_CONFIG_HOME}/nvm")"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" # This loads nvm


echo '###########################################'
echo '             NVM installed!'
echo '###########################################'
echo '###########################################'
echo '             Installing node v12.14.0!'
echo '###########################################'
nvm install 12.14.0 #keep it even for LTS
npm -v #To see npm version/ confirmation 
node -v #To see the node version/ confirmation 
echo '###########################################'
echo '             node installed!'
echo '###########################################'

echo '###########################################'
echo '             Installing expo!'
echo '###########################################'
npm install --global expo-cli  # Install expo-cli 
nvm cache clear  # clear excess stuff out

echo '###########################################'
echo '             expo installed!'
echo '###########################################'

# as stated either start new terminal to see the changes applied or update local .bashrc.
echo '###########################################'
echo '             running npm install!'
echo '###########################################'

# for our purpose we'll just pull it from main repository 
npm install
echo '###########################################'
echo '             Project is ready to run!'
echo '###########################################'

echo '###########################################'
echo '             Finel test!'
echo '###########################################'
expo start --web

