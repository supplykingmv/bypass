// Text Paraphraser - Educational Tool
class TextParaphraser {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.initializeWordCount();
    }

    initializeElements() {
        this.originalText = document.getElementById('originalText');
        this.paraphrasedText = document.getElementById('paraphrasedText');
        this.paraphraseBtn = document.getElementById('paraphraseBtn');
        this.copyBtn = document.getElementById('copyBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.paraphraseLevel = document.getElementById('paraphraseLevel');
        this.style = document.getElementById('style');
        this.inputWordCount = document.getElementById('inputWordCount');
        this.outputWordCount = document.getElementById('outputWordCount');
        this.loadingOverlay = document.getElementById('loadingOverlay');
        this.notification = document.getElementById('notification');
    }

    bindEvents() {
        this.originalText.addEventListener('input', () => this.updateWordCount('input'));
        this.paraphrasedText.addEventListener('input', () => this.updateWordCount('output'));
        this.paraphraseBtn.addEventListener('click', () => this.paraphraseText());
        this.copyBtn.addEventListener('click', () => this.copyToClipboard());
        this.clearBtn.addEventListener('click', () => this.clearText());
    }

    initializeWordCount() {
        this.updateWordCount('input');
        this.updateWordCount('output');
    }

    updateWordCount(type) {
        const textarea = type === 'input' ? this.originalText : this.paraphrasedText;
        const wordCountElement = type === 'input' ? this.inputWordCount : this.outputWordCount;
        const wordCount = this.countWords(textarea.value);
        wordCountElement.textContent = `${wordCount} words`;
    }

    countWords(text) {
        return text.trim() ? text.trim().split(/\s+/).length : 0;
    }

    async paraphraseText() {
        const originalText = this.originalText.value.trim();
        
        if (!originalText) {
            this.showNotification('Please enter some text to paraphrase.', 'error');
            return;
        }

        this.showLoading(true);
        this.paraphraseBtn.disabled = true;

        try {
            const paraphrasedText = await this.performParaphrasing(originalText);
            this.paraphrasedText.value = paraphrasedText;
            this.updateWordCount('output');
            this.copyBtn.disabled = false;
            this.showNotification('Text paraphrased successfully!', 'success');
        } catch (error) {
            this.showNotification('Error paraphrasing text. Please try again.', 'error');
            console.error('Paraphrasing error:', error);
        } finally {
            this.showLoading(false);
            this.paraphraseBtn.disabled = false;
        }
    }

    async performParaphrasing(text) {
        const level = this.paraphraseLevel.value;
        const style = this.style.value;
        
        // Simulate processing time for better UX
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        return this.paraphraseWithStrategies(text, level, style);
    }

    paraphraseWithStrategies(text, level, style) {
        let paraphrasedText = text;

        // First, break text into sentences for more natural processing
        const sentences = this.splitIntoSentences(paraphrasedText);
        let processedSentences = [];

        // Process each sentence with human-like variations
        sentences.forEach((sentence, index) => {
            let processedSentence = sentence.trim();
            if (!processedSentence) return;

            // Apply different paraphrasing strategies based on level
            switch (level) {
                case 'light':
                    processedSentence = this.lightParaphrasing(processedSentence);
                    break;
                case 'medium':
                    processedSentence = this.mediumParaphrasing(processedSentence);
                    break;
                case 'heavy':
                    processedSentence = this.heavyParaphrasing(processedSentence);
                    break;
                case 'stealth':
                    processedSentence = this.stealthParaphrasing(processedSentence);
                    break;
            }

            // Add human-like variations
            processedSentence = this.addHumanVariations(processedSentence, index, sentences.length);
            
            // Apply style adjustments
            processedSentence = this.applyStyle(processedSentence, style);
            
            processedSentences.push(processedSentence);
        });

        // Reconstruct with natural flow
        paraphrasedText = this.reconstructWithNaturalFlow(processedSentences);
        
        // Final human-like touches
        paraphrasedText = this.addFinalHumanTouches(paraphrasedText);

        return paraphrasedText;
    }

    lightParaphrasing(text) {
        // Light paraphrasing - minimal changes
        let result = text;
        
        // Replace common words with synonyms
        result = this.replaceSynonyms(result, this.getLightSynonyms());
        
        // Minor sentence structure changes
        result = this.adjustSentenceStructure(result, 'light');
        
        return result;
    }

    mediumParaphrasing(text) {
        // Medium paraphrasing - balanced changes
        let result = text;
        
        // Replace words with synonyms
        result = this.replaceSynonyms(result, this.getMediumSynonyms());
        
        // Adjust sentence structure
        result = this.adjustSentenceStructure(result, 'medium');
        
        // Change some phrases
        result = this.replacePhrases(result, this.getPhraseReplacements());
        
        return result;
    }

    heavyParaphrasing(text) {
        // Heavy paraphrasing - extensive changes
        let result = text;
        
        // Replace words with synonyms
        result = this.replaceSynonyms(result, this.getHeavySynonyms());
        
        // Major sentence structure changes
        result = this.adjustSentenceStructure(result, 'heavy');
        
        // Replace phrases and expressions
        result = this.replacePhrases(result, this.getPhraseReplacements());
        
        // Change sentence order where possible
        result = this.reorderSentences(result);
        
        return result;
    }

    replaceSynonyms(text, synonymMap) {
        let result = text;
        
        for (const [original, synonyms] of Object.entries(synonymMap)) {
            const regex = new RegExp(`\\b${original}\\b`, 'gi');
            const randomSynonym = synonyms[Math.floor(Math.random() * synonyms.length)];
            result = result.replace(regex, randomSynonym);
        }
        
        return result;
    }

    adjustSentenceStructure(text, intensity) {
        let sentences = text.split(/[.!?]+/).filter(s => s.trim());
        let result = sentences.map(sentence => {
            sentence = sentence.trim();
            if (!sentence) return '';
            
            switch (intensity) {
                case 'light':
                    return this.lightStructureChange(sentence);
                case 'medium':
                    return this.mediumStructureChange(sentence);
                case 'heavy':
                    return this.heavyStructureChange(sentence);
                default:
                    return sentence;
            }
        }).filter(s => s).join('. ') + '.';
        
        return result;
    }

    lightStructureChange(sentence) {
        // Simple passive to active voice changes
        if (sentence.includes(' is ') || sentence.includes(' are ') || sentence.includes(' was ') || sentence.includes(' were ')) {
            return sentence.replace(/\b(is|are|was|were)\b/g, (match) => {
                const replacements = {
                    'is': ['appears to be', 'seems to be', 'looks like'],
                    'are': ['appear to be', 'seem to be', 'look like'],
                    'was': ['appeared to be', 'seemed to be', 'looked like'],
                    'were': ['appeared to be', 'seemed to be', 'looked like']
                };
                return replacements[match][Math.floor(Math.random() * replacements[match].length)];
            });
        }
        return sentence;
    }

    mediumStructureChange(sentence) {
        // More complex structure changes
        let result = sentence;
        
        // Add introductory phrases
        const introPhrases = ['It is important to note that', 'It should be mentioned that', 'It is worth noting that', 'It is essential to understand that'];
        if (Math.random() < 0.3) {
            result = introPhrases[Math.floor(Math.random() * introPhrases.length)] + ' ' + result.toLowerCase();
        }
        
        // Change sentence beginnings
        result = result.replace(/^(The|This|That|These|Those)\b/, (match) => {
            const replacements = {
                'The': ['This particular', 'The specific', 'The given'],
                'This': ['The current', 'The present', 'The existing'],
                'That': ['The aforementioned', 'The previously mentioned', 'The stated'],
                'These': ['The current', 'The present', 'The existing'],
                'Those': ['The aforementioned', 'The previously mentioned', 'The stated']
            };
            return replacements[match][Math.floor(Math.random() * replacements[match].length)];
        });
        
        return result;
    }

    heavyStructureChange(sentence) {
        // Major structural changes
        let result = sentence;
        
        // Completely restructure some sentences
        if (Math.random() < 0.4) {
            result = this.restructureSentence(result);
        }
        
        // Add complex introductory clauses
        const complexIntros = [
            'In light of the fact that',
            'Given the circumstances that',
            'Considering the situation where',
            'With regard to the matter that',
            'In the context of the fact that'
        ];
        
        if (Math.random() < 0.3) {
            result = complexIntros[Math.floor(Math.random() * complexIntros.length)] + ' ' + result.toLowerCase();
        }
        
        return result;
    }

    restructureSentence(sentence) {
        // Simple sentence restructuring
        const words = sentence.split(' ');
        if (words.length > 4) {
            // Move some words around
            const firstPart = words.slice(0, Math.floor(words.length / 2));
            const secondPart = words.slice(Math.floor(words.length / 2));
            return secondPart.join(' ') + ', ' + firstPart.join(' ');
        }
        return sentence;
    }

    replacePhrases(text, phraseMap) {
        let result = text;
        
        for (const [original, replacements] of Object.entries(phraseMap)) {
            const regex = new RegExp(original.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
            const randomReplacement = replacements[Math.floor(Math.random() * replacements.length)];
            result = result.replace(regex, randomReplacement);
        }
        
        return result;
    }

    reorderSentences(text) {
        const sentences = text.split(/[.!?]+/).filter(s => s.trim());
        if (sentences.length > 1 && Math.random() < 0.3) {
            // Sometimes reorder sentences
            const shuffled = [...sentences];
            for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }
            return shuffled.filter(s => s).join('. ') + '.';
        }
        return text;
    }

    applyStyle(text, style) {
        switch (style) {
            case 'formal':
                return this.makeFormal(text);
            case 'casual':
                return this.makeCasual(text);
            case 'academic':
                return this.makeAcademic(text);
            case 'creative':
                return this.makeCreative(text);
            case 'humanlike':
                return this.makeHumanLike(text);
            default:
                return text;
        }
    }

    makeFormal(text) {
        return text
            .replace(/\bdon't\b/g, 'do not')
            .replace(/\bcan't\b/g, 'cannot')
            .replace(/\bwon't\b/g, 'will not')
            .replace(/\bit's\b/g, 'it is')
            .replace(/\bthat's\b/g, 'that is');
    }

    makeCasual(text) {
        return text
            .replace(/\bdo not\b/g, "don't")
            .replace(/\bcannot\b/g, "can't")
            .replace(/\bwill not\b/g, "won't")
            .replace(/\bit is\b/g, "it's")
            .replace(/\bthat is\b/g, "that's");
    }

    makeAcademic(text) {
        return text
            .replace(/\bgood\b/g, 'beneficial')
            .replace(/\bbad\b/g, 'detrimental')
            .replace(/\bbig\b/g, 'substantial')
            .replace(/\bsmall\b/g, 'minimal')
            .replace(/\bimportant\b/g, 'significant');
    }

    makeCreative(text) {
        return text
            .replace(/\bvery\b/g, 'incredibly')
            .replace(/\breally\b/g, 'truly')
            .replace(/\bgood\b/g, 'remarkable')
            .replace(/\bbad\b/g, 'unfortunate')
            .replace(/\bimportant\b/g, 'crucial');
    }

    makeHumanLike(text) {
        let result = text;
        
        // Apply comprehensive human-like transformations
        result = this.applyAdvancedSynonymReplacement(result);
        result = this.varySentenceStructureDramatically(result);
        result = this.addHumanWritingPatterns(result);
        result = this.varySentenceLengthAndComplexity(result);
        result = this.useDiverseGrammaticalStructures(result);
        result = this.addNaturalLanguageVariations(result);
        result = this.avoidAIWritingPatterns(result);
        result = this.addHumanIdiosyncrasies(result);
        
        return result;
    }

    applyAdvancedSynonymReplacement(text) {
        let result = text;
        
        // Advanced synonym replacement with context awareness
        const advancedSynonyms = {
            // Common words with extensive alternatives
            'use': ['utilize', 'employ', 'apply', 'leverage', 'make use of', 'adopt', 'implement', 'harness', 'exploit'],
            'show': ['demonstrate', 'display', 'reveal', 'illustrate', 'present', 'exhibit', 'manifest', 'indicate', 'suggest'],
            'help': ['assist', 'support', 'aid', 'facilitate', 'guide', 'enable', 'promote', 'foster', 'encourage'],
            'make': ['create', 'produce', 'generate', 'develop', 'build', 'construct', 'establish', 'form', 'craft'],
            'get': ['obtain', 'acquire', 'receive', 'attain', 'secure', 'gain', 'achieve', 'procure', 'collect'],
            'give': ['provide', 'offer', 'supply', 'deliver', 'present', 'grant', 'bestow', 'confer', 'allocate'],
            'take': ['accept', 'receive', 'acquire', 'obtain', 'grab', 'seize', 'capture', 'claim', 'extract'],
            'find': ['discover', 'locate', 'identify', 'uncover', 'come across', 'detect', 'spot', 'recognize', 'pinpoint'],
            'think': ['believe', 'consider', 'contemplate', 'reflect', 'feel', 'suppose', 'assume', 'conclude', 'reason'],
            'know': ['understand', 'comprehend', 'recognize', 'perceive', 'realize', 'grasp', 'appreciate', 'acknowledge', 'fathom'],
            
            // Transition words with natural alternatives
            'however': ['nevertheless', 'nonetheless', 'on the other hand', 'in contrast', 'though', 'yet', 'still', 'but', 'whereas'],
            'therefore': ['consequently', 'thus', 'hence', 'accordingly', 'so', 'as a result', 'for this reason', 'because of this'],
            'because': ['due to', 'owing to', 'as a result of', 'on account of', 'since', 'given that', 'in light of', 'considering'],
            'although': ['despite the fact that', 'even though', 'notwithstanding', 'while', 'though', 'whereas', 'albeit', 'in spite of'],
            'also': ['furthermore', 'moreover', 'additionally', 'in addition', 'plus', 'besides', 'what\'s more', 'on top of that'],
            
            // Descriptive words with rich alternatives
            'good': ['excellent', 'great', 'fine', 'positive', 'solid', 'superior', 'outstanding', 'remarkable', 'impressive'],
            'bad': ['poor', 'negative', 'unfavorable', 'not great', 'lacking', 'inadequate', 'substandard', 'inferior', 'deficient'],
            'big': ['large', 'significant', 'substantial', 'major', 'considerable', 'extensive', 'massive', 'huge', 'enormous'],
            'small': ['little', 'minor', 'slight', 'minimal', 'tiny', 'modest', 'limited', 'insignificant', 'negligible'],
            'important': ['significant', 'crucial', 'essential', 'vital', 'key', 'critical', 'paramount', 'fundamental', 'pivotal'],
            'new': ['novel', 'innovative', 'contemporary', 'modern', 'fresh', 'recent', 'latest', 'cutting-edge', 'state-of-the-art'],
            'old': ['ancient', 'traditional', 'conventional', 'established', 'classic', 'vintage', 'outdated', 'obsolete', 'archaic'],
            'different': ['distinct', 'unique', 'varied', 'diverse', 'various', 'disparate', 'contrasting', 'divergent', 'unlike']
        };
        
        for (const [original, synonyms] of Object.entries(advancedSynonyms)) {
            const regex = new RegExp(`\\b${original}\\b`, 'gi');
            const randomSynonym = synonyms[Math.floor(Math.random() * synonyms.length)];
            // Replace with probability to maintain natural variation
            if (Math.random() < 0.8) {
                result = result.replace(regex, randomSynonym);
            }
        }
        
        return result;
    }

    varySentenceStructureDramatically(text) {
        const sentences = text.split(/[.!?]+/).filter(s => s.trim());
        let result = sentences.map((sentence, index) => {
            let processedSentence = sentence.trim();
            if (!processedSentence) return '';
            
            // Apply different structural changes based on position and length
            if (index % 3 === 0) {
                processedSentence = this.restructureWithInversion(processedSentence);
            } else if (index % 3 === 1) {
                processedSentence = this.restructureWithSubordination(processedSentence);
            } else {
                processedSentence = this.restructureWithCoordination(processedSentence);
            }
            
            return processedSentence;
        }).filter(s => s).join('. ');
        
        return result + '.';
    }

    restructureWithInversion(sentence) {
        // Use subject-verb inversion and other structural changes
        const words = sentence.split(' ');
        if (words.length > 4) {
            // Move adverbial phrases to the beginning
            if (words.includes('often') || words.includes('sometimes') || words.includes('usually')) {
                const adverb = words.find(w => ['often', 'sometimes', 'usually'].includes(w));
                const remaining = words.filter(w => w !== adverb);
                return adverb.charAt(0).toUpperCase() + adverb.slice(1) + ', ' + remaining.join(' ').toLowerCase();
            }
            
            // Use passive voice occasionally
            if (Math.random() < 0.3) {
                return this.convertToPassive(sentence);
            }
        }
        return sentence;
    }

    restructureWithSubordination(sentence) {
        // Add subordinate clauses and complex structures
        const subordinators = [
            'although', 'while', 'whereas', 'since', 'because', 'if', 'when', 'unless', 'until', 'before', 'after'
        ];
        
        if (Math.random() < 0.4) {
            const subordinator = subordinators[Math.floor(Math.random() * subordinators.length)];
            return subordinator + ' ' + sentence.toLowerCase() + ', ' + this.generateSubordinateClause();
        }
        
        return sentence;
    }

    restructureWithCoordination(sentence) {
        // Use coordination and parallel structures
        const coordinators = ['and', 'but', 'or', 'yet', 'so', 'for', 'nor'];
        
        if (Math.random() < 0.3) {
            const coordinator = coordinators[Math.floor(Math.random() * coordinators.length)];
            return sentence + ' ' + coordinator + ' ' + this.generateCoordinatedClause();
        }
        
        return sentence;
    }

    convertToPassive(sentence) {
        // Simple passive voice conversion
        return sentence
            .replace(/\b(\w+)\s+(\w+)\s+(\w+)/, '$3 is $2ed by $1')
            .replace(/\b(\w+)\s+(\w+)/, '$2 is $1ed');
    }

    generateSubordinateClause() {
        const clauses = [
            'this approach proves effective',
            'the results are promising',
            'the method works well',
            'the outcome is positive',
            'the process is successful'
        ];
        return clauses[Math.floor(Math.random() * clauses.length)];
    }

    generateCoordinatedClause() {
        const clauses = [
            'it also provides additional benefits',
            'the results are equally impressive',
            'the approach offers similar advantages',
            'the method demonstrates comparable effectiveness',
            'the process yields consistent outcomes'
        ];
        return clauses[Math.floor(Math.random() * clauses.length)];
    }

    addHumanWritingPatterns(text) {
        let result = text;
        
        // Add natural human writing patterns
        result = this.addNaturalTransitions(result);
        result = this.addConversationalElements(result);
        result = this.addPersonalTouches(result);
        result = this.addNaturalEmphasis(result);
        
        return result;
    }

    addNaturalTransitions(text) {
        const transitions = [
            'Additionally,', 'Moreover,', 'Furthermore,', 'In addition,', 'Also,',
            'What\'s more,', 'On top of that,', 'Besides,', 'Plus,', 'And then,',
            'Meanwhile,', 'At the same time,', 'In the meantime,', 'Simultaneously,',
            'Consequently,', 'As a result,', 'Therefore,', 'Thus,', 'Hence,',
            'However,', 'Nevertheless,', 'On the other hand,', 'In contrast,', 'Yet,'
        ];
        
        const sentences = text.split(/[.!?]+/).filter(s => s.trim());
        let result = sentences.map((sentence, index) => {
            if (index > 0 && Math.random() < 0.4) {
                const transition = transitions[Math.floor(Math.random() * transitions.length)];
                return transition + ' ' + sentence.toLowerCase();
            }
            return sentence;
        }).join('. ');
        
        return result + '.';
    }

    addConversationalElements(text) {
        // Add conversational elements that humans use
        return text
            .replace(/\b(it is|there is|this is)\b/g, (match) => {
                const contractions = {
                    'it is': "it's",
                    'there is': "there's", 
                    'this is': "this's"
                };
                return Math.random() < 0.6 ? contractions[match] : match;
            })
            .replace(/\b(do not|cannot|will not|is not|are not)\b/g, (match) => {
                const contractions = {
                    'do not': "don't",
                    'cannot': "can't",
                    'will not': "won't",
                    'is not': "isn't",
                    'are not': "aren't"
                };
                return Math.random() < 0.7 ? contractions[match] : match;
            });
    }

    addPersonalTouches(text) {
        // Add personal touches and opinions
        const personalPhrases = [
            'it\'s worth noting that',
            'it should be mentioned that',
            'it\'s important to understand that',
            'it\'s interesting to observe that',
            'it\'s crucial to recognize that'
        ];
        
        const sentences = text.split(/[.!?]+/).filter(s => s.trim());
        let result = sentences.map((sentence, index) => {
            if (index === 0 && Math.random() < 0.3) {
                const phrase = personalPhrases[Math.floor(Math.random() * personalPhrases.length)];
                return phrase + ' ' + sentence.toLowerCase();
            }
            return sentence;
        }).join('. ');
        
        return result + '.';
    }

    addNaturalEmphasis(text) {
        // Add natural emphasis patterns
        return text
            .replace(/\b(very|really|quite|rather)\b/g, (match) => {
                const alternatives = ['pretty', 'fairly', 'somewhat', 'rather', 'sort of', 'kind of'];
                return Math.random() < 0.5 ? alternatives[Math.floor(Math.random() * alternatives.length)] : match;
            })
            .replace(/\b(extremely|incredibly|tremendously)\b/g, (match) => {
                const alternatives = ['very', 'really', 'quite', 'rather', 'pretty'];
                return Math.random() < 0.6 ? alternatives[Math.floor(Math.random() * alternatives.length)] : match;
            });
    }

    varySentenceLengthAndComplexity(text) {
        const sentences = text.split(/[.!?]+/).filter(s => s.trim());
        let result = sentences.map((sentence, index) => {
            let processedSentence = sentence.trim();
            if (!processedSentence) return '';
            
            // Vary sentence length and complexity
            if (index % 4 === 0) {
                processedSentence = this.createComplexSentence(processedSentence);
            } else if (index % 4 === 1) {
                processedSentence = this.createSimpleSentence(processedSentence);
            } else if (index % 4 === 2) {
                processedSentence = this.createCompoundSentence(processedSentence);
            } else {
                processedSentence = this.createComplexCompoundSentence(processedSentence);
            }
            
            return processedSentence;
        }).filter(s => s).join('. ');
        
        return result + '.';
    }

    createComplexSentence(sentence) {
        // Create complex sentences with subordinate clauses
        const complexStarters = [
            'Although it may seem that',
            'While it is true that',
            'Since it has been established that',
            'Given that',
            'In light of the fact that'
        ];
        
        if (Math.random() < 0.4) {
            const starter = complexStarters[Math.floor(Math.random() * complexStarters.length)];
            return starter + ' ' + sentence.toLowerCase() + ', ' + this.generateComplexClause();
        }
        
        return sentence;
    }

    createSimpleSentence(sentence) {
        // Simplify complex sentences
        return sentence
            .replace(/\b(which|that)\s+[^,]+,\s*/g, '')
            .replace(/\b(in order to|so as to)\b/g, 'to')
            .replace(/\b(due to the fact that|owing to the fact that)\b/g, 'because')
            .replace(/\b(furthermore|moreover|additionally)\b/g, 'also');
    }

    createCompoundSentence(sentence) {
        // Create compound sentences
        const coordinators = ['and', 'but', 'or', 'yet', 'so', 'for', 'nor'];
        const coordinator = coordinators[Math.floor(Math.random() * coordinators.length)];
        
        if (Math.random() < 0.5) {
            return sentence + ' ' + coordinator + ' ' + this.generateCompoundClause();
        }
        
        return sentence;
    }

    createComplexCompoundSentence(sentence) {
        // Create complex-compound sentences
        if (Math.random() < 0.3) {
            return this.createComplexSentence(sentence) + ', and ' + this.generateCompoundClause();
        }
        return sentence;
    }

    generateComplexClause() {
        const clauses = [
            'the implications are significant',
            'the benefits are substantial',
            'the results are promising',
            'the approach is effective',
            'the method proves successful'
        ];
        return clauses[Math.floor(Math.random() * clauses.length)];
    }

    generateCompoundClause() {
        const clauses = [
            'it also provides additional advantages',
            'the results are equally impressive',
            'the approach offers similar benefits',
            'the method demonstrates comparable effectiveness',
            'the process yields consistent outcomes'
        ];
        return clauses[Math.floor(Math.random() * clauses.length)];
    }

    useDiverseGrammaticalStructures(text) {
        let result = text;
        
        // Use diverse grammatical structures
        result = this.addGerundPhrases(result);
        result = this.addInfinitivePhrases(result);
        result = this.addParticipialPhrases(result);
        result = this.addAbsolutePhrases(result);
        result = this.varyVerbTenses(result);
        
        return result;
    }

    addGerundPhrases(text) {
        // Add gerund phrases for variety
        return text.replace(/\b(by|through|via)\s+(\w+ing)\b/g, (match, preposition, gerund) => {
            const alternatives = [
                `by ${gerund}`,
                `through ${gerund}`,
                `via ${gerund}`,
                `by means of ${gerund}`,
                `through the process of ${gerund}`
            ];
            return alternatives[Math.floor(Math.random() * alternatives.length)];
        });
    }

    addInfinitivePhrases(text) {
        // Add infinitive phrases
        return text.replace(/\b(to\s+\w+)\b/g, (match) => {
            if (Math.random() < 0.3) {
                return match + ' effectively';
            }
            return match;
        });
    }

    addParticipialPhrases(text) {
        // Add participial phrases
        const sentences = text.split(/[.!?]+/).filter(s => s.trim());
        let result = sentences.map((sentence, index) => {
            if (index > 0 && Math.random() < 0.2) {
                const participialPhrases = [
                    'Having considered this,',
                    'Taking this into account,',
                    'Given these factors,',
                    'Considering these points,',
                    'With this in mind,'
                ];
                const phrase = participialPhrases[Math.floor(Math.random() * participialPhrases.length)];
                return phrase + ' ' + sentence.toLowerCase();
            }
            return sentence;
        }).join('. ');
        
        return result + '.';
    }

    addAbsolutePhrases(text) {
        // Add absolute phrases
        const sentences = text.split(/[.!?]+/).filter(s => s.trim());
        let result = sentences.map((sentence, index) => {
            if (Math.random() < 0.15) {
                const absolutePhrases = [
                    'The situation being what it is,',
                    'The circumstances considered,',
                    'The evidence presented,',
                    'The data analyzed,',
                    'The results obtained,'
                ];
                const phrase = absolutePhrases[Math.floor(Math.random() * absolutePhrases.length)];
                return phrase + ' ' + sentence.toLowerCase();
            }
            return sentence;
        }).join('. ');
        
        return result + '.';
    }

    varyVerbTenses(text) {
        // Vary verb tenses for natural flow
        return text
            .replace(/\b(is|are)\b/g, (match) => {
                const alternatives = ['has been', 'will be', 'can be', 'may be', 'might be'];
                return Math.random() < 0.2 ? alternatives[Math.floor(Math.random() * alternatives.length)] : match;
            })
            .replace(/\b(was|were)\b/g, (match) => {
                const alternatives = ['had been', 'would be', 'could be', 'might have been'];
                return Math.random() < 0.2 ? alternatives[Math.floor(Math.random() * alternatives.length)] : match;
            });
    }

    addNaturalLanguageVariations(text) {
        let result = text;
        
        // Add natural language variations
        result = this.addColloquialisms(result);
        result = this.addIdiomaticExpressions(result);
        result = this.addNaturalRepetition(result);
        result = this.addNaturalPauses(result);
        
        return result;
    }

    addColloquialisms(text) {
        // Add colloquial expressions
        return text
            .replace(/\b(very good|excellent)\b/g, (match) => {
                const alternatives = ['pretty good', 'quite good', 'really good', 'pretty excellent'];
                return Math.random() < 0.3 ? alternatives[Math.floor(Math.random() * alternatives.length)] : match;
            })
            .replace(/\b(very bad|terrible)\b/g, (match) => {
                const alternatives = ['pretty bad', 'quite bad', 'really bad', 'pretty terrible'];
                return Math.random() < 0.3 ? alternatives[Math.floor(Math.random() * alternatives.length)] : match;
            });
    }

    addIdiomaticExpressions(text) {
        // Add idiomatic expressions
        const idioms = {
            'make sure': 'ensure',
            'take into account': 'consider',
            'in the long run': 'ultimately',
            'at the end of the day': 'finally',
            'it goes without saying': 'obviously'
        };
        
        for (const [idiom, replacement] of Object.entries(idioms)) {
            if (Math.random() < 0.2) {
                text = text.replace(new RegExp(idiom, 'gi'), replacement);
            }
        }
        
        return text;
    }

    addNaturalRepetition(text) {
        // Add natural repetition patterns
        return text.replace(/\b(the|and|of|to|in|for|with|on|at|by)\b/g, (match) => {
            // Occasionally repeat common words for natural flow
            if (Math.random() < 0.03) {
                return match + ' ' + match;
            }
            return match;
        });
    }

    addNaturalPauses(text) {
        // Add natural pauses and rhythm
        return text
            .replace(/\b(and|but|however|therefore)\b/g, (match) => {
                if (Math.random() < 0.3) {
                    return match + ',';
                }
                return match;
            })
            .replace(/\b(well|so|now|then)\b/g, (match) => {
                if (Math.random() < 0.2) {
                    return match + ',';
                }
                return match;
            });
    }

    avoidAIWritingPatterns(text) {
        let result = text;
        
        // Avoid common AI writing patterns
        result = this.avoidOverlyFormalLanguage(result);
        result = this.avoidRepetitiveStructures(result);
        result = this.avoidPerfectGrammar(result);
        result = this.avoidAIKeywords(result);
        
        return result;
    }

    avoidOverlyFormalLanguage(text) {
        // Replace overly formal language with more natural alternatives
        return text
            .replace(/\b(furthermore|moreover|additionally)\b/g, (match) => {
                const alternatives = ['also', 'plus', 'and', 'too', 'as well'];
                return alternatives[Math.floor(Math.random() * alternatives.length)];
            })
            .replace(/\b(utilize|employ|implement)\b/g, (match) => {
                const alternatives = ['use', 'make use of', 'apply'];
                return alternatives[Math.floor(Math.random() * alternatives.length)];
            });
    }

    avoidRepetitiveStructures(text) {
        // Avoid repetitive sentence structures
        const sentences = text.split(/[.!?]+/).filter(s => s.trim());
        let result = sentences.map((sentence, index) => {
            // Vary sentence starters
            if (sentence.startsWith('The ') && index > 0) {
                const alternatives = ['It', 'This', 'That', 'There', 'Here'];
                const alternative = alternatives[Math.floor(Math.random() * alternatives.length)];
                return alternative + sentence.slice(3);
            }
            return sentence;
        }).join('. ');
        
        return result + '.';
    }

    avoidPerfectGrammar(text) {
        // Add occasional grammatical variations that humans make
        if (Math.random() < 0.1) {
            return text.replace(/\b(less|fewer)\b/g, (match) => {
                // Humans sometimes use "less" instead of "fewer"
                return Math.random() < 0.5 ? 'less' : match;
            });
        }
        return text;
    }

    avoidAIKeywords(text) {
        // Replace AI-typical keywords with more human alternatives
        return text
            .replace(/\b(leverage|optimize|streamline|facilitate)\b/g, (match) => {
                const alternatives = {
                    'leverage': 'use',
                    'optimize': 'improve',
                    'streamline': 'simplify',
                    'facilitate': 'help'
                };
                return alternatives[match] || match;
            });
    }

    addHumanIdiosyncrasies(text) {
        let result = text;
        
        // Add human writing idiosyncrasies
        result = this.addInconsistentCapitalization(result);
        result = this.addInconsistentPunctuation(result);
        result = this.addNaturalTypos(result);
        result = this.addPersonalStyle(result);
        
        return result;
    }

    addInconsistentCapitalization(text) {
        // Add occasional inconsistent capitalization
        if (Math.random() < 0.05) {
            return text.replace(/\b(important|significant|crucial|essential)\b/g, (match) => {
                return Math.random() < 0.3 ? match.toUpperCase() : match;
            });
        }
        return text;
    }

    addInconsistentPunctuation(text) {
        // Add inconsistent punctuation patterns
        return text
            .replace(/\.\s+/g, (match) => Math.random() < 0.05 ? '... ' : match)
            .replace(/\b(well|so|now|then)\b/g, (match) => {
                return Math.random() < 0.15 ? match + ',' : match;
            });
    }

    addNaturalTypos(text) {
        // Add very occasional natural typos
        if (Math.random() < 0.02) {
            return text.replace(/\bthe\b/g, (match, offset) => {
                return offset === 0 && Math.random() < 0.1 ? 'teh' : match;
            });
        }
        return text;
    }

    addPersonalStyle(text) {
        // Add personal writing style elements
        return text
            .replace(/\b(it is|there is|this is)\b/g, (match) => {
                const contractions = {
                    'it is': "it's",
                    'there is': "there's",
                    'this is': "this's"
                };
                return Math.random() < 0.7 ? contractions[match] : match;
            })
            .replace(/\b(do not|cannot|will not|is not|are not)\b/g, (match) => {
                const contractions = {
                    'do not': "don't",
                    'cannot': "can't",
                    'will not': "won't",
                    'is not': "isn't",
                    'are not': "aren't"
                };
                return Math.random() < 0.8 ? contractions[match] : match;
            });
    }

    // New methods for human-like paraphrasing
    splitIntoSentences(text) {
        // More sophisticated sentence splitting
        return text.split(/(?<=[.!?])\s+(?=[A-Z])/).filter(s => s.trim());
    }

    addHumanVariations(sentence, index, totalSentences) {
        let result = sentence;
        
        // Add occasional human writing quirks
        if (Math.random() < 0.15) {
            result = this.addWritingQuirks(result);
        }
        
        // Vary sentence length naturally
        if (Math.random() < 0.2) {
            result = this.varySentenceLength(result);
        }
        
        // Add natural transitions between sentences
        if (index > 0 && Math.random() < 0.3) {
            result = this.addNaturalTransitions(result, index, totalSentences);
        }
        
        // Occasionally add parenthetical thoughts
        if (Math.random() < 0.1) {
            result = this.addParentheticalThoughts(result);
        }
        
        return result;
    }

    addWritingQuirks(sentence) {
        const quirks = [
            // Add occasional contractions in formal text
            () => sentence.replace(/\bdo not\b/g, "don't"),
            () => sentence.replace(/\bcannot\b/g, "can't"),
            // Add informal connectors
            () => sentence.replace(/\bhowever\b/g, "though"),
            () => sentence.replace(/\btherefore\b/g, "so"),
            // Add conversational elements
            () => sentence.replace(/\bit is important\b/g, "it's important"),
            () => sentence.replace(/\bthere are\b/g, "there's"),
        ];
        
        const randomQuirk = quirks[Math.floor(Math.random() * quirks.length)];
        return randomQuirk();
    }

    varySentenceLength(sentence) {
        // Sometimes combine short sentences or split long ones
        if (sentence.length < 50 && Math.random() < 0.3) {
            return this.expandSentence(sentence);
        } else if (sentence.length > 100 && Math.random() < 0.2) {
            return this.splitLongSentence(sentence);
        }
        return sentence;
    }

    expandSentence(sentence) {
        const expansions = [
            (s) => s.replace(/\.$/, ", which is quite significant."),
            (s) => s.replace(/\.$/, ", and this is important to note."),
            (s) => s.replace(/\.$/, ", as we can see."),
            (s) => s.replace(/\.$/, ", which makes sense."),
        ];
        
        const randomExpansion = expansions[Math.floor(Math.random() * expansions.length)];
        return randomExpansion(sentence);
    }

    splitLongSentence(sentence) {
        // Simple sentence splitting at conjunctions
        const splitPoints = [', and ', ', but ', ', however ', ', therefore '];
        for (const point of splitPoints) {
            if (sentence.includes(point)) {
                const parts = sentence.split(point);
                if (parts.length === 2) {
                    return parts[0] + '.' + parts[1].charAt(0).toUpperCase() + parts[1].slice(1);
                }
            }
        }
        return sentence;
    }

    addNaturalTransitions(sentence, index, totalSentences) {
        const transitions = [
            'Additionally, ',
            'Moreover, ',
            'Furthermore, ',
            'In addition, ',
            'Also, ',
            'What\'s more, ',
            'On top of that, ',
            'Besides, ',
        ];
        
        if (Math.random() < 0.2) {
            const transition = transitions[Math.floor(Math.random() * transitions.length)];
            return transition + sentence.toLowerCase();
        }
        return sentence;
    }

    addParentheticalThoughts(sentence) {
        const thoughts = [
            ' (which is quite interesting)',
            ' (as you might expect)',
            ' (surprisingly enough)',
            ' (as it turns out)',
            ' (which makes sense)',
            ' (as we\'ll see)',
        ];
        
        const thought = thoughts[Math.floor(Math.random() * thoughts.length)];
        const insertPoint = Math.floor(sentence.length * 0.7);
        return sentence.slice(0, insertPoint) + thought + sentence.slice(insertPoint);
    }

    reconstructWithNaturalFlow(sentences) {
        let result = sentences.join('. ');
        
        // Add natural paragraph breaks for longer texts
        if (sentences.length > 4) {
            const midPoint = Math.floor(sentences.length / 2);
            const firstPart = sentences.slice(0, midPoint).join('. ');
            const secondPart = sentences.slice(midPoint).join('. ');
            result = firstPart + '.\n\n' + secondPart;
        }
        
        return result + '.';
    }

    addFinalHumanTouches(text) {
        let result = text;
        
        // Add occasional typos that humans make (very rarely)
        if (Math.random() < 0.05) {
            result = this.addSubtleTypos(result);
        }
        
        // Vary punctuation naturally
        result = this.varyPunctuation(result);
        
        // Add natural spacing variations
        result = this.addNaturalSpacing(result);
        
        // Add human-like sentence rhythm variations
        result = this.addRhythmVariations(result);
        
        // Add occasional filler words that humans use
        result = this.addNaturalFillers(result);
        
        return result;
    }

    addSubtleTypos(text) {
        const typos = [
            // Common typos that don't change meaning much
            () => text.replace(/\bthe\b/g, (match, offset) => offset === 0 ? 'teh' : match),
            () => text.replace(/\band\b/g, (match, offset) => Math.random() < 0.1 ? 'adn' : match),
            () => text.replace(/\bwith\b/g, (match, offset) => Math.random() < 0.1 ? 'wth' : match),
        ];
        
        const randomTypo = typos[Math.floor(Math.random() * typos.length)];
        return randomTypo();
    }

    varyPunctuation(text) {
        // Sometimes use different punctuation for variety
        return text
            .replace(/\.\.\./g, '…') // Replace three dots with ellipsis
            .replace(/\b!\b/g, (match, offset) => Math.random() < 0.1 ? '.' : match);
    }

    addNaturalSpacing(text) {
        // Add natural spacing variations
        return text
            .replace(/\s+/g, ' ') // Normalize spaces
            .replace(/([.!?])\s+/g, '$1 '); // Ensure proper spacing after punctuation
    }

    addRhythmVariations(text) {
        // Add natural rhythm by varying sentence structure
        const sentences = text.split(/[.!?]+/).filter(s => s.trim());
        let result = sentences.map((sentence, index) => {
            // Occasionally add rhythm breaks
            if (Math.random() < 0.2) {
                return this.addRhythmBreak(sentence);
            }
            return sentence;
        }).join('. ');
        
        return result + '.';
    }

    addRhythmBreak(sentence) {
        // Add natural pauses or rhythm breaks
        const breaks = [
            (s) => s.replace(/\b(and|but|however)\b/g, '$1, '),
            (s) => s.replace(/\b(which|that)\b/g, ', $1'),
            (s) => s.replace(/\b(in fact|indeed|actually)\b/g, ', $1, '),
        ];
        
        const randomBreak = breaks[Math.floor(Math.random() * breaks.length)];
        return randomBreak(sentence);
    }

    addNaturalFillers(text) {
        // Add occasional natural filler words that humans use
        const fillers = [
            (t) => t.replace(/\b(well|so|now|then)\b/g, (match, offset) => 
                offset === 0 && Math.random() < 0.1 ? match + ', ' : match),
            (t) => t.replace(/\b(you know|I mean|sort of|kind of)\b/g, (match) => 
                Math.random() < 0.15 ? match : ''),
        ];
        
        let result = text;
        fillers.forEach(filler => {
            result = filler(result);
        });
        
        return result;
    }

    // Enhanced paraphrasing methods with more natural patterns
    lightParaphrasing(text) {
        let result = text;
        
        // Use more natural synonym replacement
        result = this.replaceWithNaturalSynonyms(result, this.getNaturalLightSynonyms());
        
        // Add subtle structural changes
        result = this.addSubtleStructuralChanges(result);
        
        return result;
    }

    mediumParaphrasing(text) {
        let result = text;
        
        // More comprehensive natural synonym replacement
        result = this.replaceWithNaturalSynonyms(result, this.getNaturalMediumSynonyms());
        
        // Add moderate structural changes
        result = this.addModerateStructuralChanges(result);
        
        // Replace phrases with more natural alternatives
        result = this.replaceWithNaturalPhrases(result);
        
        return result;
    }

    heavyParaphrasing(text) {
        let result = text;
        
        // Extensive natural synonym replacement
        result = this.replaceWithNaturalSynonyms(result, this.getNaturalHeavySynonyms());
        
        // Major structural changes
        result = this.addMajorStructuralChanges(result);
        
        // Replace phrases and expressions
        result = this.replaceWithNaturalPhrases(result);
        
        // Change sentence order naturally
        result = this.reorderSentencesNaturally(result);
        
        return result;
    }

    stealthParaphrasing(text) {
        let result = text;
        
        // Advanced AI-bypass techniques
        result = this.applyStealthTechniques(result);
        
        // Use advanced synonym replacement with context awareness
        result = this.replaceWithContextualSynonyms(result);
        
        // Apply sophisticated structural changes
        result = this.applyAdvancedStructuralChanges(result);
        
        // Use human-like phrase variations
        result = this.applyHumanLikePhrases(result);
        
        // Add natural writing patterns
        result = this.addNaturalWritingPatterns(result);
        
        // Apply anti-detection measures
        result = this.applyAntiDetectionMeasures(result);
        
        return result;
    }

    applyStealthTechniques(text) {
        let result = text;
        
        // Vary sentence complexity naturally
        result = this.varySentenceComplexity(result);
        
        // Add human-like inconsistencies
        result = this.addHumanInconsistencies(result);
        
        // Use natural language patterns
        result = this.useNaturalLanguagePatterns(result);
        
        return result;
    }

    varySentenceComplexity(text) {
        const sentences = text.split(/[.!?]+/).filter(s => s.trim());
        return sentences.map(sentence => {
            // Randomly vary complexity
            if (Math.random() < 0.3) {
                return this.simplifySentence(sentence);
            } else if (Math.random() < 0.2) {
                return this.complexifySentence(sentence);
            }
            return sentence;
        }).join('. ') + '.';
    }

    simplifySentence(sentence) {
        // Simplify complex sentences occasionally
        return sentence
            .replace(/\b(which|that)\s+[^,]+,\s*/g, '')
            .replace(/\b(in order to|so as to)\b/g, 'to')
            .replace(/\b(due to the fact that|owing to the fact that)\b/g, 'because');
    }

    complexifySentence(sentence) {
        // Add complexity to simple sentences
        return sentence
            .replace(/\bto\b/g, (match, offset) => 
                offset > 0 && Math.random() < 0.3 ? 'in order to' : match)
            .replace(/\bbecause\b/g, (match) => 
                Math.random() < 0.3 ? 'due to the fact that' : match);
    }

    addHumanInconsistencies(text) {
        let result = text;
        
        // Add occasional inconsistencies that humans make
        if (Math.random() < 0.1) {
            result = this.addInconsistentCapitalization(result);
        }
        
        if (Math.random() < 0.15) {
            result = this.addInconsistentPunctuation(result);
        }
        
        return result;
    }

    addInconsistentCapitalization(text) {
        // Occasionally use inconsistent capitalization
        return text.replace(/\b(important|significant|crucial)\b/g, (match) => 
            Math.random() < 0.2 ? match.toUpperCase() : match);
    }

    addInconsistentPunctuation(text) {
        // Add inconsistent punctuation patterns
        return text
            .replace(/\.\s+/g, (match) => Math.random() < 0.1 ? '... ' : match)
            .replace(/\b(well|so|now)\b/g, (match) => 
                Math.random() < 0.2 ? match + ',' : match);
    }

    useNaturalLanguagePatterns(text) {
        let result = text;
        
        // Use natural language patterns that humans use
        result = this.addNaturalConnectors(result);
        result = this.addNaturalEmphasis(result);
        result = this.addNaturalQualifiers(result);
        
        return result;
    }

    addNaturalConnectors(text) {
        const connectors = [
            (t) => t.replace(/\b(and|but)\b/g, (match) => 
                Math.random() < 0.3 ? match + ', ' : match),
            (t) => t.replace(/\b(however|therefore|moreover)\b/g, (match) => 
                Math.random() < 0.4 ? ', ' + match + ', ' : match),
        ];
        
        let result = text;
        connectors.forEach(connector => {
            result = connector(result);
        });
        
        return result;
    }

    addNaturalEmphasis(text) {
        // Add natural emphasis patterns
        return text
            .replace(/\b(very|really|quite|rather)\b/g, (match) => 
                Math.random() < 0.6 ? match : '')
            .replace(/\b(extremely|incredibly|tremendously)\b/g, (match) => 
                Math.random() < 0.7 ? match : 'very');
    }

    addNaturalQualifiers(text) {
        // Add natural qualifiers that humans use
        const qualifiers = [
            'sort of', 'kind of', 'pretty much', 'more or less', 'basically'
        ];
        
        return text.replace(/\b(is|are|was|were)\b/g, (match) => {
            if (Math.random() < 0.1) {
                const qualifier = qualifiers[Math.floor(Math.random() * qualifiers.length)];
                return qualifier + ' ' + match;
            }
            return match;
        });
    }

    replaceWithContextualSynonyms(text) {
        // More sophisticated synonym replacement based on context
        let result = text;
        
        // Context-aware replacements
        result = result.replace(/\b(use|utilize|employ)\b/g, (match) => {
            const alternatives = ['make use of', 'leverage', 'apply', 'implement', 'adopt'];
            return alternatives[Math.floor(Math.random() * alternatives.length)];
        });
        
        result = result.replace(/\b(show|demonstrate|display)\b/g, (match) => {
            const alternatives = ['reveal', 'illustrate', 'present', 'exhibit', 'manifest'];
            return alternatives[Math.floor(Math.random() * alternatives.length)];
        });
        
        return result;
    }

    applyAdvancedStructuralChanges(sentence) {
        let result = sentence;
        
        // Advanced structural changes
        if (Math.random() < 0.4) {
            result = this.restructureWithNaturalFlow(result);
        }
        
        if (Math.random() < 0.3) {
            result = this.addNaturalSubordination(result);
        }
        
        return result;
    }

    restructureWithNaturalFlow(sentence) {
        // Restructure with natural flow patterns
        const words = sentence.split(' ');
        if (words.length > 8) {
            // Move clauses around naturally
            const firstHalf = words.slice(0, Math.floor(words.length / 2));
            const secondHalf = words.slice(Math.floor(words.length / 2));
            
            if (Math.random() < 0.5) {
                return secondHalf.join(' ') + ', ' + firstHalf.join(' ');
            }
        }
        return sentence;
    }

    addNaturalSubordination(sentence) {
        // Add natural subordination
        const subordinators = [
            'although', 'while', 'whereas', 'since', 'because', 'if', 'when'
        ];
        
        if (Math.random() < 0.3) {
            const subordinator = subordinators[Math.floor(Math.random() * subordinators.length)];
            return subordinator + ' ' + sentence.toLowerCase();
        }
        
        return sentence;
    }

    applyHumanLikePhrases(text) {
        let result = text;
        
        // Replace with more human-like phrases
        const humanPhrases = {
            'in order to': ['to', 'so as to', 'with the aim of', 'for the purpose of'],
            'as well as': ['and also', 'along with', 'plus', 'together with'],
            'such as': ['like', 'including', 'for example', 'for instance'],
            'for example': ['for instance', 'like', 'such as', 'including'],
            'on the other hand': ['however', 'but', 'though', 'whereas'],
            'in fact': ['actually', 'indeed', 'really', 'truly'],
            'at the same time': ['simultaneously', 'meanwhile', 'while', 'concurrently'],
            'as a result': ['so', 'therefore', 'thus', 'consequently'],
            'in addition': ['also', 'furthermore', 'moreover', 'plus'],
            'in conclusion': ['finally', 'ultimately', 'to wrap up', 'to conclude']
        };
        
        for (const [original, replacements] of Object.entries(humanPhrases)) {
            const regex = new RegExp(original.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
            const randomReplacement = replacements[Math.floor(Math.random() * replacements.length)];
            if (Math.random() < 0.7) {
                result = result.replace(regex, randomReplacement);
            }
        }
        
        return result;
    }

    addNaturalWritingPatterns(text) {
        let result = text;
        
        // Add natural writing patterns
        result = this.addNaturalTransitions(result);
        result = this.addNaturalRepetition(result);
        result = this.addNaturalVariation(result);
        
        return result;
    }

    addNaturalTransitions(text) {
        const transitions = [
            'Additionally,', 'Moreover,', 'Furthermore,', 'In addition,', 'Also,',
            'What\'s more,', 'On top of that,', 'Besides,', 'Plus,', 'And then,'
        ];
        
        const sentences = text.split(/[.!?]+/).filter(s => s.trim());
        let result = sentences.map((sentence, index) => {
            if (index > 0 && Math.random() < 0.3) {
                const transition = transitions[Math.floor(Math.random() * transitions.length)];
                return transition + ' ' + sentence.toLowerCase();
            }
            return sentence;
        }).join('. ');
        
        return result + '.';
    }

    addNaturalRepetition(text) {
        // Add natural repetition patterns
        return text.replace(/\b(the|and|of|to|in|for|with|on|at|by)\b/g, (match) => {
            // Occasionally repeat common words for natural flow
            if (Math.random() < 0.05) {
                return match + ' ' + match;
            }
            return match;
        });
    }

    addNaturalVariation(text) {
        // Add natural variation in word choice
        return text.replace(/\b(said|stated|mentioned)\b/g, (match) => {
            const alternatives = ['noted', 'observed', 'commented', 'remarked', 'pointed out'];
            return alternatives[Math.floor(Math.random() * alternatives.length)];
        });
    }

    applyAntiDetectionMeasures(text) {
        let result = text;
        
        // Apply measures to avoid AI detection
        result = this.avoidAIpatterns(result);
        result = this.addHumanIdiosyncrasies(result);
        result = this.varyWritingStyle(result);
        
        return result;
    }

    avoidAIpatterns(text) {
        // Avoid common AI writing patterns
        let result = text;
        
        // Avoid overly formal language
        result = result.replace(/\b(furthermore|moreover|additionally)\b/g, (match) => {
            const alternatives = ['also', 'plus', 'and', 'too'];
            return alternatives[Math.floor(Math.random() * alternatives.length)];
        });
        
        // Avoid repetitive sentence starters
        result = result.replace(/^(The|This|That|These|Those)\b/gm, (match) => {
            const alternatives = ['It', 'There', 'Here', 'Now', 'Well'];
            return alternatives[Math.floor(Math.random() * alternatives.length)];
        });
        
        return result;
    }

    addHumanIdiosyncrasies(text) {
        // Add human writing idiosyncrasies
        let result = text;
        
        // Add occasional informal language
        if (Math.random() < 0.2) {
            result = result.replace(/\b(very|really|quite)\b/g, (match) => {
                const alternatives = ['pretty', 'rather', 'sort of', 'kind of'];
                return alternatives[Math.floor(Math.random() * alternatives.length)];
            });
        }
        
        // Add occasional contractions
        if (Math.random() < 0.3) {
            result = result.replace(/\b(do not|cannot|will not|is not|are not)\b/g, (match) => {
                const contractions = {
                    'do not': "don't",
                    'cannot': "can't",
                    'will not': "won't",
                    'is not': "isn't",
                    'are not': "aren't"
                };
                return contractions[match] || match;
            });
        }
        
        return result;
    }

    varyWritingStyle(text) {
        // Vary writing style to avoid detection
        let result = text;
        
        // Mix formal and informal elements
        result = result.replace(/\b(utilize|employ|implement)\b/g, (match) => {
            const alternatives = ['use', 'make use of', 'apply'];
            return alternatives[Math.floor(Math.random() * alternatives.length)];
        });
        
        // Vary sentence structure
        result = result.replace(/\b(It is|There is|This is)\b/g, (match) => {
            const alternatives = ['It\'s', 'There\'s', 'This\'s'];
            return alternatives[Math.floor(Math.random() * alternatives.length)];
        });
        
        return result;
    }

    replaceWithNaturalSynonyms(text, synonymMap) {
        let result = text;
        
        for (const [original, synonyms] of Object.entries(synonymMap)) {
            const regex = new RegExp(`\\b${original}\\b`, 'gi');
            const randomSynonym = synonyms[Math.floor(Math.random() * synonyms.length)];
            // Only replace some instances to maintain natural variation
            if (Math.random() < 0.7) {
                result = result.replace(regex, randomSynonym);
            }
        }
        
        return result;
    }

    addSubtleStructuralChanges(sentence) {
        // Very subtle changes that maintain natural flow
        return sentence
            .replace(/\bIt is\b/g, 'It\'s')
            .replace(/\bThere is\b/g, 'There\'s')
            .replace(/\bThat is\b/g, 'That\'s');
    }

    addModerateStructuralChanges(sentence) {
        let result = sentence;
        
        // Add introductory phrases occasionally
        if (Math.random() < 0.3) {
            const intros = ['It\'s worth noting that', 'It should be mentioned that', 'It\'s important to understand that'];
            const intro = intros[Math.floor(Math.random() * intros.length)];
            result = intro + ' ' + result.toLowerCase();
        }
        
        return result;
    }

    addMajorStructuralChanges(sentence) {
        let result = sentence;
        
        // More dramatic restructuring
        if (Math.random() < 0.4) {
            result = this.restructureSentenceNaturally(result);
        }
        
        return result;
    }

    restructureSentenceNaturally(sentence) {
        // More natural sentence restructuring
        const words = sentence.split(' ');
        if (words.length > 6) {
            // Move some words around more naturally
            const firstPart = words.slice(0, Math.floor(words.length / 3));
            const middlePart = words.slice(Math.floor(words.length / 3), Math.floor(words.length * 2 / 3));
            const lastPart = words.slice(Math.floor(words.length * 2 / 3));
            
            // Sometimes rearrange parts
            if (Math.random() < 0.5) {
                return middlePart.join(' ') + ', ' + firstPart.join(' ') + ' ' + lastPart.join(' ');
            }
        }
        return sentence;
    }

    replaceWithNaturalPhrases(text) {
        let result = text;
        
        const naturalPhrases = {
            'in order to': ['to', 'so as to', 'with the goal of'],
            'as well as': ['and also', 'along with', 'plus'],
            'such as': ['like', 'including', 'for example'],
            'for example': ['for instance', 'like', 'such as'],
            'on the other hand': ['however', 'but', 'though'],
            'in fact': ['actually', 'indeed', 'really'],
            'at the same time': ['simultaneously', 'meanwhile', 'while'],
            'as a result': ['so', 'therefore', 'thus'],
            'in addition': ['also', 'furthermore', 'plus'],
            'in conclusion': ['finally', 'ultimately', 'to wrap up']
        };
        
        for (const [original, replacements] of Object.entries(naturalPhrases)) {
            const regex = new RegExp(original.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
            const randomReplacement = replacements[Math.floor(Math.random() * replacements.length)];
            if (Math.random() < 0.6) {
                result = result.replace(regex, randomReplacement);
            }
        }
        
        return result;
    }

    reorderSentencesNaturally(text) {
        const sentences = text.split(/[.!?]+/).filter(s => s.trim());
        if (sentences.length > 2 && Math.random() < 0.4) {
            // More natural reordering - keep some logical flow
            const shuffled = [...sentences];
            // Only swap adjacent sentences to maintain some coherence
            for (let i = 0; i < shuffled.length - 1; i += 2) {
                if (Math.random() < 0.5) {
                    [shuffled[i], shuffled[i + 1]] = [shuffled[i + 1], shuffled[i]];
                }
            }
            return shuffled.filter(s => s).join('. ') + '.';
        }
        return text;
    }

    // Enhanced synonym dictionaries with more natural alternatives
    getNaturalLightSynonyms() {
        return {
            'good': ['great', 'excellent', 'fine', 'positive', 'solid'],
            'bad': ['poor', 'negative', 'unfavorable', 'not great', 'lacking'],
            'big': ['large', 'significant', 'substantial', 'major', 'considerable'],
            'small': ['little', 'minor', 'slight', 'minimal', 'tiny'],
            'important': ['significant', 'crucial', 'essential', 'vital', 'key'],
            'use': ['utilize', 'employ', 'apply', 'leverage', 'make use of'],
            'help': ['assist', 'support', 'aid', 'facilitate', 'guide'],
            'show': ['demonstrate', 'display', 'reveal', 'illustrate', 'present'],
            'make': ['create', 'produce', 'generate', 'develop', 'build'],
            'get': ['obtain', 'acquire', 'receive', 'attain', 'secure']
        };
    }

    getNaturalMediumSynonyms() {
        return {
            ...this.getNaturalLightSynonyms(),
            'think': ['believe', 'consider', 'contemplate', 'reflect', 'feel'],
            'know': ['understand', 'comprehend', 'recognize', 'perceive', 'realize'],
            'see': ['observe', 'notice', 'perceive', 'witness', 'spot'],
            'find': ['discover', 'locate', 'identify', 'uncover', 'come across'],
            'give': ['provide', 'offer', 'supply', 'deliver', 'present'],
            'take': ['accept', 'receive', 'acquire', 'obtain', 'grab'],
            'come': ['arrive', 'approach', 'reach', 'attain', 'get to'],
            'go': ['proceed', 'advance', 'move', 'travel', 'head'],
            'say': ['state', 'declare', 'express', 'articulate', 'mention'],
            'tell': ['inform', 'notify', 'advise', 'communicate', 'share']
        };
    }

    getNaturalHeavySynonyms() {
        return {
            ...this.getNaturalMediumSynonyms(),
            'because': ['due to', 'owing to', 'as a result of', 'on account of', 'since'],
            'however': ['nevertheless', 'nonetheless', 'on the other hand', 'in contrast', 'though'],
            'therefore': ['consequently', 'thus', 'hence', 'accordingly', 'so'],
            'although': ['despite the fact that', 'even though', 'notwithstanding', 'while', 'though'],
            'also': ['furthermore', 'moreover', 'additionally', 'in addition', 'plus'],
            'first': ['initially', 'primarily', 'originally', 'at the outset', 'to begin with'],
            'last': ['finally', 'ultimately', 'conclusively', 'in conclusion', 'at the end'],
            'new': ['novel', 'innovative', 'contemporary', 'modern', 'fresh'],
            'old': ['ancient', 'traditional', 'conventional', 'established', 'classic'],
            'different': ['distinct', 'unique', 'varied', 'diverse', 'various']
        };
    }

    // Synonym dictionaries
    getLightSynonyms() {
        return {
            'good': ['excellent', 'great', 'fine', 'positive'],
            'bad': ['poor', 'negative', 'unfavorable', 'inadequate'],
            'big': ['large', 'significant', 'substantial', 'considerable'],
            'small': ['little', 'minor', 'slight', 'minimal'],
            'important': ['significant', 'crucial', 'essential', 'vital'],
            'use': ['utilize', 'employ', 'apply', 'leverage'],
            'help': ['assist', 'support', 'aid', 'facilitate'],
            'show': ['demonstrate', 'display', 'reveal', 'illustrate'],
            'make': ['create', 'produce', 'generate', 'develop'],
            'get': ['obtain', 'acquire', 'receive', 'attain']
        };
    }

    getMediumSynonyms() {
        return {
            ...this.getLightSynonyms(),
            'think': ['believe', 'consider', 'contemplate', 'reflect'],
            'know': ['understand', 'comprehend', 'recognize', 'perceive'],
            'see': ['observe', 'notice', 'perceive', 'witness'],
            'find': ['discover', 'locate', 'identify', 'uncover'],
            'give': ['provide', 'offer', 'supply', 'deliver'],
            'take': ['accept', 'receive', 'acquire', 'obtain'],
            'come': ['arrive', 'approach', 'reach', 'attain'],
            'go': ['proceed', 'advance', 'move', 'travel'],
            'say': ['state', 'declare', 'express', 'articulate'],
            'tell': ['inform', 'notify', 'advise', 'communicate']
        };
    }

    getHeavySynonyms() {
        return {
            ...this.getMediumSynonyms(),
            'because': ['due to', 'owing to', 'as a result of', 'on account of'],
            'however': ['nevertheless', 'nonetheless', 'on the other hand', 'in contrast'],
            'therefore': ['consequently', 'thus', 'hence', 'accordingly'],
            'although': ['despite the fact that', 'even though', 'notwithstanding', 'while'],
            'also': ['furthermore', 'moreover', 'additionally', 'in addition'],
            'first': ['initially', 'primarily', 'originally', 'at the outset'],
            'last': ['finally', 'ultimately', 'conclusively', 'in conclusion'],
            'new': ['novel', 'innovative', 'contemporary', 'modern'],
            'old': ['ancient', 'traditional', 'conventional', 'established'],
            'different': ['distinct', 'unique', 'varied', 'diverse']
        };
    }

    getPhraseReplacements() {
        return {
            'in order to': ['so as to', 'with the aim of', 'for the purpose of'],
            'as well as': ['in addition to', 'along with', 'together with'],
            'such as': ['including', 'like', 'for example'],
            'for example': ['for instance', 'such as', 'including'],
            'on the other hand': ['conversely', 'alternatively', 'in contrast'],
            'in fact': ['actually', 'indeed', 'in reality'],
            'at the same time': ['simultaneously', 'concurrently', 'meanwhile'],
            'as a result': ['consequently', 'therefore', 'thus'],
            'in addition': ['furthermore', 'moreover', 'additionally'],
            'in conclusion': ['finally', 'ultimately', 'to summarize']
        };
    }

    async copyToClipboard() {
        const text = this.paraphrasedText.value;
        
        if (!text) {
            this.showNotification('No text to copy!', 'error');
            return;
        }

        try {
            await navigator.clipboard.writeText(text);
            this.showNotification('Text copied to clipboard!', 'success');
        } catch (err) {
            // Fallback for older browsers
            this.paraphrasedText.select();
            document.execCommand('copy');
            this.showNotification('Text copied to clipboard!', 'success');
        }
    }

    clearText() {
        this.originalText.value = '';
        this.paraphrasedText.value = '';
        this.updateWordCount('input');
        this.updateWordCount('output');
        this.copyBtn.disabled = true;
        this.showNotification('Text cleared!', 'success');
    }

    showLoading(show) {
        if (show) {
            this.loadingOverlay.classList.add('show');
        } else {
            this.loadingOverlay.classList.remove('show');
        }
    }

    showNotification(message, type = 'success') {
        this.notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        this.notification.className = `notification show ${type}`;
        
        setTimeout(() => {
            this.notification.classList.remove('show');
        }, 3000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TextParaphraser();
});

// Add some CSS for notification types
const style = document.createElement('style');
style.textContent = `
    .notification.error {
        background: #f56565;
    }
    .notification.success {
        background: #48bb78;
    }
`;
document.head.appendChild(style);
