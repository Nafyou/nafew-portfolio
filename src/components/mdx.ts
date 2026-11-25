// Components you can use inside any .mdx content file WITHOUT an import line.
// To make a new one available everywhere, import it here and add it to the object.
import SketchByName from './sketch/SketchByName.astro';
import Caption from './Caption.astro';
import NameSuggestions from './NameSuggestions.astro';

export const mdxComponents = {
  Sketch: SketchByName,   // <Sketch name="TeachTangent" />
  Caption,                // <Caption>handwritten line with **orange** emphasis</Caption>
  NameSuggestions,        // <NameSuggestions question="…" starters={['…']} />
};
