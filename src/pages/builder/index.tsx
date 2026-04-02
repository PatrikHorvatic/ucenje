/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useRef } from 'react';
import styles from "./styles.module.css";
import grapesjs, { Editor } from 'grapesjs';
import { panels } from './panels';
import { commands } from './commands';
import { registerBlocks } from './blocks';  // 👈 new import
import basicBlocks from 'grapesjs-blocks-basic';

export type PluginOptions = {
	blocks?: string[];
	block?: (blockId: string) => ({});
	modalImportTitle?: string;
	modalImportButton?: string;
	modalImportLabel?: string;
	modalImportContent?: string | ((editor: Editor) => string);
	importViewerOptions?: Record<string, any>;
	textCleanCanvas?: string;
	showStylesOnChange?: boolean;
	useCustomTheme?: boolean;
};

export type RequiredPluginOptions = Required<PluginOptions>;

export default function Builder() {
	const editorRef = useRef<Editor | null>(null);

	const config = useMemo<RequiredPluginOptions>(() => ({
		blocks: ['link-block', 'quote', 'text-basic'],
		block: () => ({}),
		modalImportTitle: 'Import',
		modalImportButton: 'Import',
		modalImportLabel: '',
		modalImportContent: '',
		importViewerOptions: {},
		textCleanCanvas: 'Are you sure you want to clear the canvas?',
		showStylesOnChange: true,
		useCustomTheme: true,
	}), []);

	useEffect(() => {
		if (editorRef.current) return;

		editorRef.current = grapesjs.init({
			container: '#gjs',
			showToolbar: false,
			showOffsets: true,
			noticeOnUnload: false,
			fromElement: true,
			height: '100%',
			width: '100%',
			storageManager: false,
			panels: { defaults: [] },
			// Enable category grouping in the block manager
			blockManager: {
				appendTo: '#blocks',
			},
			plugins: [basicBlocks],
			pluginsOpts: {
				"grapesjs-blocks-basic": {
					flexGrid: true,   // IMPORTANT (modern layout)
					blocks: [
						'column1',
						'column2',
						'column3',
						'column3-7',
						'text',
						'link',
						'image',
						'video',
						'map',
						'button',
						'divider',
					],
				},
			},
		});

		commands(editorRef.current, config);
		panels(editorRef.current, config);
		registerBlocks(editorRef.current);  // 👈 register all section templates

		return () => {
			editorRef.current?.destroy();
			editorRef.current = null;
		};
	}, [config]);

	return (
		<div className={styles.main_container}>
			{/* Block manager sidebar */}
			<div id="blocks" className={styles.blocks_container} />

			{/* Canvas */}
			<div id="gjs">
				<h1>Hello World Component!</h1>
			</div>
		</div>
	);
}