import { registerBlockType } from '@wordpress/blocks';
import '../editor.scss';
import metadata from '../block.json';
import Edit from './edit';
import save from './save';
import deprecated from './deprecated';
import FaqItemEdit from './faq-item-edit';
import faqItemSave from './faq-item-save';

registerBlockType( metadata.name, { edit: Edit, save, deprecated } );

registerBlockType( 'semianalysis/faq-item', {
	title: 'FAQ Item',
	category: 'semianalysis',
	parent: [ 'semianalysis/faq' ],
	icon: 'editor-help',
	attributes: {
		question: { type: 'string', default: '' },
		answer: { type: 'string', default: '' },
		defaultOpen: { type: 'boolean', default: false },
	},
	supports: { html: false, reusable: false },
	edit: FaqItemEdit,
	save: faqItemSave,
} );
