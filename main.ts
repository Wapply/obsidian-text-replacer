import { Editor, MarkdownView, Notice, Plugin } from 'obsidian';
import { TextReplacerSettingsTab } from './settings';

export interface ReplacementRule {
	startDelimiter: string;
	endDelimiter: string;
	replacementText: string;
	keepDelimiters: boolean;
}

export interface TextReplacerSettings {
	rules: ReplacementRule[];
}

export const DEFAULT_SETTINGS: TextReplacerSettings = {
	rules: [
		{
			startDelimiter: '<!-- START -->',
			endDelimiter: '<!-- END -->',
			replacementText: 'REPLACED',
			keepDelimiters: true,
		},
	],
};

function escapeRegExp(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export default class TextReplacerPlugin extends Plugin {
	settings: TextReplacerSettings;

	async onload(): Promise<void> {
		await this.loadSettings();

		this.addCommand({
			id: 'replace-text-between',
			name: 'Replace text between delimiters',
			editorCallback: (editor: Editor) => {
				this.replaceInEditor(editor);
			},
		});

		this.addSettingTab(new TextReplacerSettingsTab(this.app, this));

		this.addRibbonIcon('replace', 'Replace text between delimiters', () => {
			const activeView = this.app.workspace.getActiveViewOfType(MarkdownView);
			if (!activeView) {
				new Notice('Open a Markdown note to replace text.');
				return;
			}
			this.replaceInEditor(activeView.editor);
		});
	}

	replaceInEditor(editor: Editor): void {
		const content = editor.getValue();
		let newText = content;
		let totalMatches = 0;

		for (const rule of this.settings.rules) {
			const { startDelimiter, endDelimiter, replacementText } = rule;
			if (!startDelimiter || !endDelimiter) continue;

			const keepDelimiters = rule.keepDelimiters ?? true;
			const pattern = new RegExp(
				`${escapeRegExp(startDelimiter)}([\\s\\S]*?)${escapeRegExp(endDelimiter)}`,
				'g'
			);

			newText = newText.replace(pattern, () => {
				totalMatches += 1;
				return keepDelimiters
					? `${startDelimiter}${replacementText}${endDelimiter}`
					: replacementText;
			});
		}

		if (totalMatches === 0) {
			new Notice('No matching delimiters found.');
			return;
		}

		if (newText !== content) {
			editor.setValue(newText);
		}
		new Notice(
			`Replaced ${totalMatches} ${totalMatches === 1 ? 'match' : 'matches'}.`
		);
	}

	async loadSettings(): Promise<void> {
		const data = (await this.loadData()) as Partial<TextReplacerSettings> | null;
		this.settings = Object.assign({}, DEFAULT_SETTINGS, data);
	}

	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
	}
}
