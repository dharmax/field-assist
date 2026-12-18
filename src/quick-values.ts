/**
 * Responsibility: Offer editable shortcuts for a scalar form control.
 * Scope: Native input events and accessible choices, independent of form submission.
 */
type Control = HTMLInputElement | HTMLTextAreaElement
type Scalar = string | number
type Choice = Scalar | {label:string, value:Scalar | (()=>Scalar), hint?:string}
export type QuickValues = readonly Choice[] | ((field:Control)=>readonly Choice[])

export function assistField(field:Control, choices:QuickValues, initial?:Scalar) {
    if (!field.value && initial!=null) field.value=String(initial)
    const group=document.createElement('div')
    group.className='quick-values'
    group.setAttribute('role','group')
    group.setAttribute('aria-label','Quick choices for '+(field.labels?.[0]?.textContent?.trim() || field.name))
    const sync=()=>{
        for(const button of Array.from(group.querySelectorAll('button'))) {
            button.disabled=field.disabled || field.readOnly
            if(button.dataset.value!=null)
                button.setAttribute('aria-pressed',String(button.dataset.value===field.value))
        }
    }
    function refresh(){
        const options=typeof choices==='function'?choices(field):choices
        group.replaceChildren()
        for(const item of options) {
            const {label,value,hint}=typeof item==='object'?item:{label:String(item),value:item,hint:undefined}
            const button=document.createElement('button')
            button.type='button'
            button.textContent=label
            if(hint)button.title=hint
            if(typeof value!=='function')button.dataset.value=String(value)
            button.onclick=()=>{
                if(field.matches(':disabled') || field.readOnly)return
                field.value=String(typeof value==='function'?value():value)
                field.dispatchEvent(new Event('input',{bubbles:true}))
                field.dispatchEvent(new Event('change',{bubbles:true}))
            }
            group.append(button)
        }
        group.hidden=!options.length
        sync()
    }
    refresh()
    field.after(group)
    field.addEventListener('input',sync)
    return {refresh, destroy(){field.removeEventListener('input',sync);group.remove()}}
}
