import readline from 'readline';
import chalk from 'chalk';
import {withFallback} from './utilis/fallback.js';

let currentModel = 'groq'; // Default model

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
function selectModel() {
    rl.question(chalk.cyan('Select model (groq/gemini): '), (answer) => {
        if (answer.toLowerCase() === 'groq' || answer.toLowerCase() === 'gemini') {
            currentModel = answer.toLowerCase();
            console.log(chalk.blue(`Using ${currentModel} model.`));
            chat();
        } else {
            console.log(chalk.red('Invalid model selection. Please choose "groq" or "gemini".'));
            selectModel();
        }
    });
}


console.log(chalk.green('Welcome to the AI Terminal Chatbot!'));
console.log(chalk.yellow('Type your message and press Enter. Type "exit" to quit. Type /help for commands\n.'));

function handleCommand(input) {
    if(input ==="/groq"){
        currentModel="groq";
        console.log(chalk.blue('Using Groq model.'));
        return true;
    }
    if(input ==="/gemini"){
        currentModel="gemini";
        console.log(chalk.blue('Using Gemini model.'));
        return true;
    }
    if(input ==="/exit"){
        console.log(chalk.green('Goodbye!'));
        process.exit(0);
    }
    if(input ==="/clear"){
        console.clear();
        return true;
    }
    if(input ==="/help"){
        console.log(chalk.yellow('Available commands:'));
        console.log(chalk.yellow('/groq - Switch to Groq model'));
        console.log(chalk.yellow('/gemini - Switch to Gemini model'));
        console.log(chalk.yellow('/exit - Exit the chatbot'));
        console.log(chalk.yellow('/help - Show this help message'));
        return true;
    }
    return false;
}

async function chat() {
    rl.question(chalk.cyan('You: '), async (input) => {
        if(!input.trim()){
            console.log(chalk.red('Please enter a valid message.'));
            return chat();
        }
        if(handleCommand(input)){
            return chat();
        }
        try {
            const response = await withFallback(input, currentModel);
            console.log(chalk.green(`AI (${currentModel}): ${response}`));
        } catch (error) {
            console.log(chalk.red('Error: ' + error.message));
        }
        chat();
    });
}

chat();