import { App, PluginSettingTab, Setting } from 'obsidian';
import type TextReplacerPlugin from './main';

export class TextReplacerSettingsTab extends PluginSettingTab {
	plugin: TextReplacerPlugin;
	private rulesContainer: HTMLElement;

	constructor(app: App, plugin: TextReplacerPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		new Setting(containerEl)
			.setName('Replacement rules')
			.setDesc('Each rule replaces text found between its start and end delimiters.')
			.setHeading()
			.addButton((button) =>
				button
					.setButtonText('Add rule')
					.setCta()
					.onClick(async () => {
						await this.addRule();
					})
			);

		this.rulesContainer = containerEl.createDiv({ cls: 'tr-rules' });
		this.renderRules();
	}

	private renderRules(): void {
		this.rulesContainer.empty();

		if (this.plugin.settings.rules.length === 0) {
			this.rulesContainer.createEl('p', {
				cls: 'tr-empty',
				text: 'No rules configured yet. Click "Add rule" to create one.',
			});
			return;
		}

		this.plugin.settings.rules.forEach((rule, index) => {
			const card = this.rulesContainer.createDiv({ cls: 'tr-rule-card' });

			new Setting(card)
				.setName(`Rule ${index + 1}`)
				.setHeading()
				.addButton((button) =>
					button
						.setButtonText('Remove')
						.setWarning()
						.onClick(async () => {
							this.plugin.settings.rules.splice(index, 1);
							await this.plugin.saveSettings();
							this.renderRules();
						})
				);

			new Setting(card)
				.setName('Start delimiter')
				.addText((text) =>
					text
						.setPlaceholder('e.g. <!-- START -->')
						.setValue(rule.startDelimiter)
						.onChange(async (value) => {
							rule.startDelimiter = value;
							await this.plugin.saveSettings();
						})
				);

			new Setting(card)
				.setName('End delimiter')
				.addText((text) =>
					text
						.setPlaceholder('e.g. <!-- END -->')
						.setValue(rule.endDelimiter)
						.onChange(async (value) => {
							rule.endDelimiter = value;
							await this.plugin.saveSettings();
						})
				);

			new Setting(card)
				.setName('Replacement text')
				.addTextArea((text) =>
					text
						.setPlaceholder('Replacement content')
						.setValue(rule.replacementText)
						.onChange(async (value) => {
							rule.replacementText = value;
							await this.plugin.saveSettings();
						})
				);

			new Setting(card)
				.setName('Keep delimiters')
				.setDesc('Preserve the start and end delimiters around the replacement text.')
				.addToggle((toggle) =>
					toggle.setValue(rule.keepDelimiters ?? true).onChange(async (value) => {
						rule.keepDelimiters = value;
						await this.plugin.saveSettings();
					})
				);
		});
	}

	private async addRule(): Promise<void> {
		this.plugin.settings.rules.push({
			startDelimiter: '',
			endDelimiter: '',
			replacementText: '',
			keepDelimiters: true,
		});
		await this.plugin.saveSettings();
		this.renderRules();
	}
}
