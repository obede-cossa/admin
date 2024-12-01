
import { ALL_PLUGINS } from './_boilerplate'
import { MDXEditor } from '@mdxeditor/editor'

export const TextEditor = () => {
  return <MDXEditor markdown={"# HELLO"} plugins={ALL_PLUGINS} contentEditableClassName='prose bg-white' className='shadow-lg p-4'/>
}
